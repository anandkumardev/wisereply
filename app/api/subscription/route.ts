import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import type { SubscriptionResponse } from "@/lib/paddle/types";

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: sub } = await supabase
    .from("subscriptions")
    .select(
      "plan, status, billing, current_period_end, cancel_at, paddle_customer_id, paddle_subscription_id"
    )
    .eq("user_id", user.id)
    .maybeSingle();

  // No subscription row → free plan
  if (!sub) {
    const response: SubscriptionResponse = {
      plan:               "free",
      status:             "inactive",
      billing:            null,
      renews_at:          null,
      cancel_at:          null,
      has_sub:            false,
      paddle_customer_id: null,
    };
    return NextResponse.json(response);
  }

  // past_due gets a grace period — treat as active for access purposes
  // The frontend can show a warning banner
  const response: SubscriptionResponse = {
    plan:               sub.plan as "free" | "pro",
    status:             sub.status,
    billing:            sub.billing,
    renews_at:          sub.current_period_end,
    cancel_at:          sub.cancel_at,
    has_sub:            !!sub.paddle_subscription_id,
    paddle_customer_id: sub.paddle_customer_id,
  };

  return NextResponse.json(response);
}