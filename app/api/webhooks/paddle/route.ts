export const runtime = "nodejs";

import { createAdminClient } from "@/lib/supabase/admin";
import { verifyPaddleWebhook } from "@/lib/paddle/verify-webhook";
import {
  sendSubscriptionActivatedEmail,
  sendSubscriptionRenewedEmail,
  sendSubscriptionCanceledEmail,
  sendPaymentFailedEmail,
} from "@/lib/email/send";

import type {
  PaddleWebhookEvent,
  PaddleSubscriptionData,
  BillingInterval,
} from "@/lib/paddle/types";

// Derive billing interval from subscription items
function getBillingInterval(data: PaddleSubscriptionData): BillingInterval {
  if (data.custom_data?.plan) return data.custom_data.plan;
  const interval = data.items?.[0]?.price?.billing_cycle?.interval;
  return interval === "year" ? "yearly" : "monthly";
}

// Fetch user email + first name from Supabase Auth
async function getUserInfo(
  supabase: ReturnType<typeof createAdminClient>,
  userId: string,
) {
  const { data, error } = await supabase.auth.admin.getUserById(userId);
  if (error || !data.user) {
    console.error("getUserInfo failed:", error);
    return { email: null, userName: undefined };
  }
  return {
    email: data.user.email ?? null,
    userName: (data.user.user_metadata?.full_name as string | undefined)?.split(
      " ",
    )[0],
  };
}

export async function POST(req: Request) {
  // 1. Read raw body BEFORE parsing (signature requires raw bytes)
  const rawBody = await req.text();
  const signatureHeader = req.headers.get("paddle-signature") ?? "";
  const secret = process.env.PADDLE_WEBHOOK_SECRET;

  if (!secret) {
    console.error("PADDLE_WEBHOOK_SECRET not configured");
    return new Response("Server misconfigured", { status: 500 });
  }

  // 2. Verify signature
  if (!verifyPaddleWebhook(rawBody, signatureHeader, secret)) {
    console.warn("Paddle webhook: invalid signature");
    return new Response("Unauthorized", { status: 401 });
  }

  // 3. Parse event
  let event: PaddleWebhookEvent;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const { event_id, event_type, data } = event;

  if (!event_id || !event_type || !data) {
    return new Response("Invalid event structure", { status: 400 });
  }

  // 4. Extract user_id — passed via custom_data at checkout
  const userId = data.custom_data?.user_id;
  if (!userId) {
    console.warn(`Paddle ${event_type}: missing user_id in custom_data`);
    return new Response("ok", { status: 200 });
  }

  // 5. Use admin client — webhooks have no user session, need to bypass RLS
  const supabase = createAdminClient();

  // 6. Idempotency check — prevent duplicate processing on retries
  const { data: existing } = await supabase
    .from("webhook_events")
    .select("id")
    .eq("id", event_id)
    .maybeSingle();

  if (existing) {
    console.log(`Paddle ${event_type} already processed: ${event_id}`);
    return new Response("ok", { status: 200 });
  }

  // Record event BEFORE processing to handle crashes/retries
  await supabase.from("webhook_events").insert({ id: event_id, event_type });

  const billing = getBillingInterval(data);
  const renewsAt = data.current_billing_period?.ends_at ?? null;
  const priceId = data.items?.[0]?.price?.id ?? null;

  try {
    switch (event_type) {
      // ── First payment / subscription created ─────────────────────
      case "subscription.created": {
        const { error } = await supabase.from("subscriptions").upsert(
          {
            user_id: userId,
            paddle_customer_id: data.customer_id,
            paddle_subscription_id: data.id,
            price_id: priceId,
            plan: "pro",
            billing,
            status: "active",
            current_period_end: renewsAt,
            cancel_at: null,
            cancelled_at: null,
          },
          { onConflict: "user_id" },
        );

        if (error) {
          console.error("subscriptions upsert error:", error);
          return new Response("DB error", { status: 500 });
        }

        await supabase.from("users").update({ plan: "pro" }).eq("id", userId);
        console.log(`User ${userId} upgraded to pro (created)`);
        // NO email here
        break;
      }

      case "subscription.activated": {
        const { error } = await supabase.from("subscriptions").upsert(
          {
            user_id: userId,
            paddle_customer_id: data.customer_id,
            paddle_subscription_id: data.id,
            price_id: priceId,
            plan: "pro",
            billing,
            status: "active",
            current_period_end: renewsAt,
            cancel_at: null,
            cancelled_at: null,
          },
          { onConflict: "user_id" },
        );

        if (error) {
          console.error("subscriptions upsert error:", error);
          return new Response("DB error", { status: 500 });
        }

        await supabase.from("users").update({ plan: "pro" }).eq("id", userId);

        // ── Email only here ──
        const { email, userName } = await getUserInfo(supabase, userId);
        if (email) {
          sendSubscriptionActivatedEmail({
            to: email,
            userName,
            plan: "pro",
            billing,
            renewsAt,
          }).catch((err) => console.error("Activation email error:", err));
        }

        console.log(`User ${userId} upgraded to pro (activated)`);
        break;
      }

      // ── Renewal ───────────────────────────────────────────────────
      case "transaction.completed": {
        const subscriptionId =
          (data as any).subscription_id ?? (data as any).subscription?.id;

        if (!subscriptionId) break;

        // Only renewal (ignore first payment)
        if ((data as any).origin !== "subscription_recurring") break;

        const renewsAt =
          (data as any).subscription?.current_billing_period?.ends_at ?? null;

        const billing =
          (data as any).subscription?.items?.[0]?.price?.billing_cycle
            ?.interval === "year"
            ? "yearly"
            : "monthly";

        await supabase
          .from("subscriptions")
          .update({
            status: "active",
            current_period_end: renewsAt,
            cancel_at: null,
          })
          .eq("user_id", userId);

        const { email, userName } = await getUserInfo(supabase, userId);

        if (email) {
          sendSubscriptionRenewedEmail({
            to: email,
            userName,
            billing,
            renewsAt,
          }).catch((err) => console.error("Renewal email error:", err));
        }

        break;
      }

      // ── Plan changed / pause scheduled / cancel scheduled ─────────
      case "subscription.updated": {
        const scheduledCancel =
          data.scheduled_change?.action === "cancel"
            ? data.scheduled_change.effective_at
            : null;

        await supabase
          .from("subscriptions")
          .update({
            status: data.status === "active" ? "active" : data.status,
            billing,
            price_id: priceId,
            current_period_end: renewsAt,
            cancel_at: scheduledCancel,
          })
          .eq("user_id", userId);

        // No email — internal Paddle state change only
        break;
      }

      // ── Paused ────────────────────────────────────────────────────
      case "subscription.paused": {
        await supabase
          .from("subscriptions")
          .update({ status: "paused" })
          .eq("user_id", userId);

        // No email — paused is an internal state
        break;
      }

      // ── Canceled — revoke access ──────────────────────────────────
      case "subscription.canceled": {
        await supabase
          .from("subscriptions")
          .update({
            status: "canceled",
            plan: "free",
            cancelled_at: data.canceled_at ?? new Date().toISOString(),
          })
          .eq("user_id", userId);

        await supabase.from("users").update({ plan: "free" }).eq("id", userId);

        // ── Email ──
        const { email, userName } = await getUserInfo(supabase, userId);
        if (email) {
          sendSubscriptionCanceledEmail({
            to: email,
            userName,
            canceledAt: data.canceled_at,
          }).catch((err) => console.error("Canceled email error:", err));
        }

        console.log(`User ${userId} downgraded to free`);
        break;
      }

      // ── Payment failed / past due ─────────────────────────────────
      case "subscription.payment_failed":
      case "transaction.payment_failed": {
        await supabase
          .from("subscriptions")
          .update({ status: "past_due" })
          .eq("user_id", userId);

        // ── Email ──
        const { email, userName } = await getUserInfo(supabase, userId);
        if (email) {
          const nextRetryAt =
            (data as any).billing_details?.next_retry_at ?? null;
          sendPaymentFailedEmail({
            to: email,
            userName,
            nextRetryAt,
          }).catch((err) => console.error("Payment failed email error:", err));
        }

        // DO NOT downgrade users.plan here
        // Let Paddle's dunning process retry payments
        // Only revoke on subscription.canceled
        break;
      }

      default:
        console.log("Unhandled Paddle event:", event_type);
    }

    return new Response("ok", { status: 200 });
  } catch (err) {
    console.error(`Paddle ${event_type} processing error:`, err);
    return new Response("Internal error", { status: 500 });
  }
}
