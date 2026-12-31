import { NextResponse } from "next/server";
import { getAdminClient } from "@/lib/admin-context";

export async function GET(request: Request) {
  const supabase = await getAdminClient(request);
  if (!supabase) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) return NextResponse.json({ error: `Unable to load categories (database code ${error.code || "unknown"}).` }, { status: 500 });
  return NextResponse.json({ categories: data }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: Request) {
  const supabase = await getAdminClient(request);
  if (!supabase) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await request.json().catch(() => null);
  if (!body || typeof body.name !== "string" || typeof body.slug !== "string") {
    return NextResponse.json({ error: "Name and slug are required." }, { status: 400 });
  }

  const name = body.name.trim();
  const slug = body.slug.trim().toLowerCase();
  if (!name || name.length > 100 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100) {
    return NextResponse.json({ error: "Enter a valid name and URL slug." }, { status: 400 });
  }

  const { count } = await supabase.from("categories").select("id", { count: "exact", head: true });
  const { data, error } = await supabase.from("categories").insert({
    name,
    slug,
    description: typeof body.description === "string" ? body.description.trim().slice(0, 1000) : "",
    theme_key: typeof body.theme_key === "string" ? body.theme_key.slice(0, 40) : "neutral",
    sort_order: Number.isInteger(body.sort_order) ? body.sort_order : count ?? 0,
    is_active: body.is_active !== false,
  }).select("*").single();

  if (error) return NextResponse.json({ error: error.code === "23505" ? "This URL slug is already used." : `Unable to create category (database code ${error.code || "unknown"}).` }, { status: 400 });
  return NextResponse.json({ category: data }, { status: 201, headers: { "Cache-Control": "no-store" } });
}
