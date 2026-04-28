import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { createPortalSession } from "@/lib/paddle/client";

export async function POST() {
  try {
    const supabase = await createClient();

    const { data: authData } = await supabase.auth.getUser();
    const user = authData.user;

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data, error } = await supabase
      .from("subscriptions")
      .select("paddle_customer_id, paddle_subscription_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (error) {
      console.error("DB error:", error);
      return NextResponse.json(
        { error: "Database error" },
        { status: 500 }
      );
    }

    const customerId = data?.paddle_customer_id;
    const subscriptionId = data?.paddle_subscription_id;

    if (!customerId || !subscriptionId) {
      return NextResponse.json(
        { error: "No active subscription found" },
        { status: 400 }
      );
    }

    console.log("Creating portal session:", {
      userId: user.id,
      customerId,
      subscriptionId,
    });

    const { url } = await createPortalSession(
      customerId,
      subscriptionId
    );

    return NextResponse.json({ url });

  } catch (err) {
    console.error("Portal session error:", err);
    return NextResponse.json(
      { error: "Failed to create portal session" },
      { status: 500 }
    );
  }
}