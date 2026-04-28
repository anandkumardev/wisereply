import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { saveSchema } from "@/lib/validators/save";
import { canSaveReply } from "@/lib/save-limit";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Validate input
    const parsed = saveSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid data" }, { status: 400 });
    }

    const { generated_text, tone, intent, mode } = parsed.data;

    // Auth
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check save limit
    const allowed = await canSaveReply(user.id);

    if (!allowed) {
      return NextResponse.json(
        { error: "SAVE_LIMIT_REACHED" },
        { status: 403 },
      );
    }

    // Check if already exists
    const { data: existing } = await supabase
      .from("replies")
      .select("id")
      .eq("user_id", user.id)
      .eq("generated_text", generated_text)
      .eq("mode", mode)
      .maybeSingle();

    if (existing) {
      return NextResponse.json({ id: existing.id });
    }

    // Insert only if not exists
    const { data, error } = await supabase
      .from("replies")
      .insert({
        user_id: user.id,
        generated_text,
        tone,
        intent,
        mode,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ id: data.id });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to save reply" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: Request) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Missing ID" }, { status: 400 });
  }

  const { error } = await supabase
    .from("replies")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)
    .select();

  if (error) {
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

export async function GET(req: Request) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);

  const page = Number(searchParams.get("page") || 1);
  const limit = 10;

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  const { data, error } = await supabase
    .from("replies")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .range(from, to);

  return Response.json(data);
}
