import { NextResponse } from "next/server";
import { getAdminClient } from "@/lib/admin-context";

type RouteContext = { params: Promise<{ id: string }> };

const editableFields = new Set(["name", "slug", "description", "theme_key", "is_active", "sort_order"]);

export async function PATCH(request: Request, context: RouteContext) {
  const supabase = await getAdminClient(request);
  if (!supabase) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid category data." }, { status: 400 });

  const updates: Record<string, unknown> = {};
  if (typeof body.name === "string" && body.name.trim() && body.name.length <= 100) updates.name = body.name.trim();
  if (typeof body.slug === "string" && body.slug.length <= 100 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(body.slug)) updates.slug = body.slug;
  if (typeof body.description === "string") updates.description = body.description.trim().slice(0, 1000);
  if (typeof body.theme_key === "string") updates.theme_key = body.theme_key.slice(0, 40);
  if (typeof body.is_active === "boolean") updates.is_active = body.is_active;
  if (Number.isInteger(body.sort_order)) updates.sort_order = body.sort_order;

  const rejected = Object.keys(body).filter((key) => editableFields.has(key) && !(key in updates));
  if (rejected.length > 0) return NextResponse.json({ error: `Invalid value for: ${rejected.join(", ")}.` }, { status: 400 });
  if (Object.keys(updates).length === 0) return NextResponse.json({ error: "No valid changes were provided." }, { status: 400 });

  const { data, error } = await supabase.from("categories").update(updates).eq("id", id).select("*").single();
  if (error) return NextResponse.json({ error: "Unable to update category." }, { status: 400 });
  return NextResponse.json({ category: data }, { headers: { "Cache-Control": "no-store" } });
}

export async function DELETE(request: Request, context: RouteContext) {
  const supabase = await getAdminClient(request);
  if (!supabase) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await context.params;
  const { data: ranks } = await supabase.from("ranks").select("icon_path").eq("category_id", id);
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) return NextResponse.json({ error: "Unable to delete category." }, { status: 400 });

  const iconPaths = (ranks ?? []).map((rank) => rank.icon_path).filter((path): path is string => Boolean(path));
  if (iconPaths.length > 0) await supabase.storage.from("rank-icons").remove(iconPaths);
  return NextResponse.json({ success: true }, { headers: { "Cache-Control": "no-store" } });
}
