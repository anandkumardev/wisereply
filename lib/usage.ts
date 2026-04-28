import { createClient } from "./supabase/server";

export async function checkAndUpdateUsage(userId: string) {
  const supabase = await createClient();

  const { data: user, error } = await supabase
    .from("users")
    .select(
      "daily_usage_count, last_usage_date, plan, minute_request_timestamps",
    )
    .eq("id", userId)
    .single();

  if (error || !user) {
    console.error("User fetch error:", error);
    return { allowed: false };
  }

  // normalize plan
  const plan = (user.plan || "free").toLowerCase();

  const today = new Date().toISOString().split("T")[0];
  const now = Date.now();
  const oneMinuteAgo = now - 60_000;

  let usage = user.daily_usage_count || 0;

  // reset daily
  if (user.last_usage_date !== today) {
    usage = 0;
  }

  // FREE LIMIT
  if (plan === "free" && usage >= 5) {
    return { allowed: false, reason: "daily_limit_reached" };
  }

  // PRO = unlimited daily, but rate limited to 20 req/min
  if (plan === "pro") {
    const recentTimestamps: number[] = (
      user.minute_request_timestamps ?? []
    ).filter((t: number) => t > oneMinuteAgo);

    if (recentTimestamps.length >= 20) {
      return { allowed: false, reason: "rate_limit_reached" };
    }

    const { error: rateUpdateError } = await supabase
      .from("users")
      .update({ minute_request_timestamps: [...recentTimestamps, now] })
      .eq("id", userId);

    if (rateUpdateError) {
      console.error("Rate limit update error:", rateUpdateError);
      return { allowed: false, reason: "update_failed" };
    }
  }

  // update usage
  const { error: updateError } = await supabase
    .from("users")
    .update({
      daily_usage_count: usage + 1,
      last_usage_date: today,
    })
    .eq("id", userId);

  if (updateError) {
    console.error("Usage update error:", updateError);
  }

  return { allowed: true };
}
