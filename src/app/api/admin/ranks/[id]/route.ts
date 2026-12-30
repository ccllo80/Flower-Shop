import { NextResponse } from "next/server";
import { getAdminClient } from "@/lib/admin-context";

type RouteContext = { params: Promise<{ id: string }> };

const editableFields = new Set(["category_id", "name", "slug", "price_amount", "currency_code", "icon_path", "short_description", "description", "perks", "is_active", "sort_order"]);

export async function PATCH(request: Request, context: RouteContext) {
  const supabase = await getAdminClient(request);
  if (!supabase) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid rank data." }, { status: 400 });

  const updates: Record<string, unknown> = {};
  if (typeof body.category_id === "string") updates.category_id = body.category_id;
  if (typeof body.name === "string" && body.name.trim() && body.name.length <= 100) updates.name = body.name.trim();
  if (typeof body.slug === "string" && body.slug.length <= 100 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(body.slug)) updates.slug = body.slug;
  if (typeof body.price_amount === "number" && Number.isFinite(body.price_amount) && body.price_amount >= 0 && body.price_amount <= 100000000) updates.price_amount = body.price_amount;
  if (typeof body.currency_code === "string" && /^[A-Z]{3}$/.test(body.currency_code)) updates.currency_code = body.currency_code;
  if (body.currency_code === null) updates.currency_code = null;
  if (typeof body.icon_path === "string" && body.icon_path.startsWith("ranks/") || body.icon_path === null) updates.icon_path = body.icon_path;
  if (typeof body.short_description === "string") updates.short_description = body.short_description.trim().slice(0, 300);
  if (typeof body.description === "string") updates.description = body.description.trim().slice(0, 3000);
  if (Array.isArray(body.perks) && body.perks.length <= 30 && body.perks.every((item: unknown) => typeof item === "string" && item.length <= 300)) updates.perks = body.perks;
  if (typeof body.is_active === "boolean") updates.is_active = body.is_active;
  if (Number.isInteger(body.sort_order)) updates.sort_order = body.sort_order;

  const rejected = Object.keys(body).filter((key) => editableFields.has(key) && !(key in updates));
  if (rejected.length > 0) return NextResponse.json({ error: `Invalid value for: ${rejected.join(", ")}.` }, { status: 400 });
  if (Object.keys(updates).length === 0) return NextResponse.json({ error: "No valid changes were provided." }, { status: 400 });

  const { data: previous } = await supabase.from("ranks").select("icon_path").eq("id", id).maybeSingle();
  const { data, error } = await supabase.from("ranks").update(updates).eq("id", id).select("*").single();
  if (error) return NextResponse.json({ error: "Unable to update rank." }, { status: 400 });

  if (previous?.icon_path && data.icon_path !== previous.icon_path) {
    await supabase.storage.from("rank-icons").remove([previous.icon_path]);
  }
  return NextResponse.json({ rank: data }, { headers: { "Cache-Control": "no-store" } });
}

export async function DELETE(request: Request, context: RouteContext) {
  const supabase = await getAdminClient(request);
  if (!supabase) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await context.params;
  const { data: rank } = await supabase.from("ranks").select("icon_path").eq("id", id).maybeSingle();
  const { error } = await supabase.from("ranks").delete().eq("id", id);
  if (error) return NextResponse.json({ error: "Unable to delete rank." }, { status: 400 });

  if (rank?.icon_path) await supabase.storage.from("rank-icons").remove([rank.icon_path]);
  return NextResponse.json({ success: true }, { headers: { "Cache-Control": "no-store" } });
}
