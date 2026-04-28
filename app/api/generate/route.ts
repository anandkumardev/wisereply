import { NextResponse } from "next/server";
import { generateSchema } from "@/lib/validators/generate";
import { createClient } from "@/lib/supabase/server";
import { generateReply } from "@/lib/ai/groq";
import { checkAndUpdateUsage } from "@/lib/usage";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const parsed = generateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    // Destructure language
    const { input, tone, intent, mode, language } = parsed.data;

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Server-side plan check — enforce English for free users
    const { data: userData } = await supabase
      .from("users")
      .select("plan")
      .eq("id", user.id)
      .single();

    const plan = (userData?.plan || "free").toLowerCase();
    const resolvedLanguage =
      language === "Multilingual" && plan !== "pro" ? "English" : (language ?? "English");

    const usage = await checkAndUpdateUsage(user.id);
    if (!usage.allowed) {
      return NextResponse.json({ error: "LIMIT_REACHED" }, { status: 403 });
    }

    // Pass resolvedLanguage to generateReply
    const reply = await generateReply({
      input,
      tone,
      intent,
      mode,
      language: resolvedLanguage as "English" | "Multilingual",
    });

    return NextResponse.json({ reply });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}