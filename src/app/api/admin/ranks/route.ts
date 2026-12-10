import { NextResponse } from "next/server";
import { getAdminClient } from "@/lib/admin-context";

export async function GET(request: Request) {
  const supabase = await getAdminClient();
  if (!supabase) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const url = new URL(request.url);
  const categoryId = url.searchParams.get("category_id");
  let query = supabase.from("ranks").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: true });
  if (categoryId) query = query.eq("category_id", categoryId);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: "Unable to load ranks." }, { status: 500 });
  return NextResponse.json({ ranks: data }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: Request) {
  const supabase = await getAdminClient();
  if (!supabase) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await request.json().catch(() => null);
  if (
    !body ||
    typeof body.category_id !== "string" ||
    typeof body.name !== "string" ||
    typeof body.slug !== "string" ||
    typeof body.price_amount !== "number" ||
    body.price_amount < 0
  ) {
    return NextResponse.json({ error: "Category, name, slug, and a valid price are required." }, { status: 400 });
  }

  const slug = body.slug.trim().toLowerCase();
  if (!body.name.trim() || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return NextResponse.json({ error: "Enter a valid rank name and URL slug." }, { status: 400 });
  }

  const perks = Array.isArray(body.perks) && body.perks.every((item: unknown) => typeof item === "string")
    ? body.perks
    : [];

  const { count } = await supabase.from("ranks").select("id", { count: "exact", head: true }).eq("category_id", body.category_id);
  const { data, error } = await supabase.from("ranks").insert({
    category_id: body.category_id,
    name: body.name.trim(),
    slug,
    price_amount: body.price_amount,
    currency_code: typeof body.currency_code === "string" && /^[A-Z]{3}$/.test(body.currency_code) ? body.currency_code : null,
    icon_path: typeof body.icon_path === "string" ? body.icon_path : null,
    short_description: typeof body.short_description === "string" ? body.short_description.trim() : "",
    description: typeof body.description === "string" ? body.description.trim() : "",
    perks,
    sort_order: Number.isInteger(body.sort_order) ? body.sort_order : count ?? 0,
    is_active: body.is_active !== false,
  }).select("*").single();

  if (error) return NextResponse.json({ error: "Unable to create rank. Check its category and slug." }, { status: 400 });
  return NextResponse.json({ rank: data }, { status: 201 });
}
