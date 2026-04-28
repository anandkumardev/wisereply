import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Get user usage
  const { data, error } = await supabase
    .from("users")
    .select("daily_usage_count, last_usage_date")
    .eq("id", user.id)
    .single();

  if (error || !data) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  // Get subscription
  const { data: sub } = await supabase
    .from("subscriptions")
    .select("plan, status")
    .eq("user_id", user.id)
    .single();

  const today = new Date().toISOString().split("T")[0];

  const used =
    data.last_usage_date === today
      ? data.daily_usage_count
      : 0;

  const isPro = sub?.plan === "pro" && sub?.status === "active";

  return NextResponse.json({
    used,
    plan: isPro ? "pro" : "free",
  });
}