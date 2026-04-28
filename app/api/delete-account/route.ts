// import { createClient } from "@/lib/supabase/server";
// import { createAdminClient } from "@/lib/supabase/admin";
// import { NextResponse } from "next/server";

// export async function POST() {
//   const supabase = await createClient();
//   const admin = createAdminClient();

//   const {
//     data: { user },
//   } = await supabase.auth.getUser();

//   if (!user) {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//   }

//   // delete user data first
//   await supabase.from("replies").delete().eq("user_id", user.id);
//   await supabase.from("subscriptions").delete().eq("user_id", user.id);
//   await supabase.from("users").delete().eq("id", user.id);

//   // delete auth user (by admin)
//   await admin.auth.admin.deleteUser(user.id);

//   return NextResponse.json({ success: true });
// }


export const runtime = "nodejs";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const PADDLE_API =
  process.env.PADDLE_ENVIRONMENT === "production"
    ? "https://api.paddle.com"
    : "https://sandbox-api.paddle.com";

const paddleHeaders = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${process.env.PADDLE_API_KEY}`,
};

async function cancelPaddleSubscription(subscriptionId: string) {
  const res = await fetch(
    `${PADDLE_API}/subscriptions/${subscriptionId}/cancel`,
    {
      method: "POST",
      headers: paddleHeaders,
      body: JSON.stringify({ effective_from: "immediately" }),
    }
  );

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err?.error?.detail ?? "Failed to cancel subscription");
  }

  console.log(`Paddle subscription ${subscriptionId} canceled`);
}

async function archivePaddleCustomer(customerId: string) {
  const res = await fetch(`${PADDLE_API}/customers/${customerId}`, {
    method: "PATCH",
    headers: paddleHeaders,
    body: JSON.stringify({ status: "archived" }),
  });

  if (!res.ok) {
    const err = await res.json();
    console.error("Paddle archive customer error:", err?.error?.detail ?? err);
    return; // non-fatal
  }

  console.log(`Paddle customer ${customerId} archived`);
}

export async function POST() {
  const supabase = await createClient();

  // 1. Auth check
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = createAdminClient();

  try {
    // 2. Get subscription info before deleting anything
    const { data: sub } = await admin
      .from("subscriptions")
      .select("paddle_subscription_id, paddle_customer_id, status")
      .eq("user_id", user.id)
      .maybeSingle();

    // 3. Cancel subscription if still active
    if (
      sub?.paddle_subscription_id &&
      !["canceled", "cancelled"].includes(sub.status ?? "")
    ) {
      await cancelPaddleSubscription(sub.paddle_subscription_id);
    }

    // 4. Archive Paddle customer — blocks portal access completely
    if (sub?.paddle_customer_id) {
      await archivePaddleCustomer(sub.paddle_customer_id);
    }

    // 5. Delete from DB (cascade handles replies etc.)
    await supabase.from("replies").delete().eq("user_id", user.id);
    await supabase.from("subscriptions").delete().eq("user_id", user.id);
    await supabase.from("users").delete().eq("id", user.id);

    // 6. Delete Supabase auth user — always last
    const { error: authError } = await admin.auth.admin.deleteUser(user.id);
    if (authError) throw authError;

    return Response.json({ success: true });

  } catch (err: any) {
    console.error("Delete account error:", err);
    return Response.json(
      { error: err.message ?? "Failed to delete account" },
      { status: 500 }
    );
  }
}