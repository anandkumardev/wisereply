import { createClient } from "./supabase/server";

export async function canSaveReply(userId: string) {
  const supabase = await createClient();

  const { data: user } = await supabase
    .from("users")
    .select("plan")
    .eq("id", userId)
    .single();

  if (!user) return false;

  // PRO → unlimited
  if (user.plan === "pro") return true;

  const { count } = await supabase
    .from("replies")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId);

  return (count || 0) < 10;
}
