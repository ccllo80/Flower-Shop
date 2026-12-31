import { NextResponse } from "next/server";
import { getOwnerClient } from "@/lib/admin-context";

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const supabase = await getOwnerClient(request);
  if (!supabase) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await params;
  const { error } = await supabase.from("admins").delete().eq("discord_id", id);
  if (error) return NextResponse.json({ error: `Unable to remove admin (database code ${error.code || "unknown"}).` }, { status: 500 });
  return NextResponse.json({ ok: true });
}
