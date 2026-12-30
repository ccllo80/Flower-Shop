import { NextResponse } from "next/server";
import { getAdminClient } from "@/lib/admin-context";

export async function POST(request: Request) {
  const supabase = await getAdminClient(request);
  if (!supabase) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await request.json().catch(() => null);
  if (
    !body ||
    typeof body.category_id !== "string" ||
    !Array.isArray(body.ids) ||
    body.ids.length > 500 ||
    !body.ids.every((id: unknown) => typeof id === "string")
  ) {
    return NextResponse.json({ error: "A valid category ID and rank ID list are required." }, { status: 400 });
  }

  const { error } = await supabase.rpc("reorder_ranks", {
    p_category_id: body.category_id,
    p_ids: body.ids,
  });
  if (error) return NextResponse.json({ error: "Unable to save rank order." }, { status: 400 });
  return NextResponse.json({ success: true }, { headers: { "Cache-Control": "no-store" } });
}
