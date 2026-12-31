import { NextResponse } from "next/server";
import { getOwnerClient } from "@/lib/admin-context";
import { getDiscordProfileById } from "@/lib/discord-profile";

const forbidden = () => NextResponse.json({ error: "Forbidden" }, { status: 403 });

export async function GET(request: Request) {
  const supabase = await getOwnerClient(request);
  if (!supabase) return forbidden();

  const { data, error } = await supabase.from("admins").select("discord_id").order("created_at", { ascending: true });
  if (error) return NextResponse.json({ error: `Unable to load the team (database code ${error.code || "unknown"}).` }, { status: 500 });

  const members = await Promise.all(data.map(async ({ discord_id }) => {
    const profile = await getDiscordProfileById(discord_id);
    return { id: discord_id as string, name: profile?.displayName ?? null, avatarUrl: profile?.avatarUrl ?? null };
  }));
  return NextResponse.json({ members }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: Request) {
  const supabase = await getOwnerClient(request);
  if (!supabase) return forbidden();

  const body = await request.json().catch(() => null);
  const id = typeof body?.discord_id === "string" ? body.discord_id.trim() : "";
  if (!/^[0-9]{17,20}$/.test(id)) return NextResponse.json({ error: "invalid_id" }, { status: 400 });
  if (id === process.env.DISCORD_ADMIN_USER_ID) return NextResponse.json({ error: "is_owner" }, { status: 400 });

  const { error } = await supabase.from("admins").insert({ discord_id: id });
  if (error) return NextResponse.json({ error: error.code === "23505" ? "exists" : `Unable to add admin (database code ${error.code || "unknown"}).` }, { status: 400 });
  return NextResponse.json({ ok: true }, { status: 201 });
}
