import { createClient } from "./server";

export async function createUserIfNotExists() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  //ALWAYS GET LATEST NAME
  const fullName = user.user_metadata?.full_name || "";

  const { data: existingUser } = await supabase
    .from("users")
    .select("*")
    .eq("id", user.id)
    .single();

  //If exists but name is missing → update it
  if (existingUser) {
    if (!existingUser.full_name && fullName) {
      await supabase
        .from("users")
        .update({ full_name: fullName })
        .eq("id", user.id);
    }

    return existingUser;
  }

  // Insert new user
  const { data, error } = await supabase
    .from("users")
    .insert({
      id: user.id,
      email: user.email,
      full_name: fullName,
      plan: "free",
    })
    .select()
    .single();

  if (error) {
    console.error("User creation error:", error);
    return null;
  }

  return data;
}
