import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CategoryStorefront } from "@/components/category-storefront";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const supabase = await createClient();

  const { data: category } = await supabase
    .from("categories")
    .select("id, name, description, theme_key")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (!category) notFound();

  const { data: ranks } = await supabase
    .from("ranks")
    .select("id, name, price_amount, currency_code, short_description, description, perks, icon_path")
    .eq("category_id", category.id)
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  const ranksWithIcons = await Promise.all((ranks ?? []).map(async (rank) => {
    if (!rank.icon_path) return { ...rank, iconUrl: null };
    const { data } = await supabase.storage.from("rank-icons").createSignedUrl(rank.icon_path, 60);
    return { ...rank, iconUrl: data?.signedUrl ?? null };
  }));

  return (
    <>
      <SiteHeader />
      <CategoryStorefront
        category={category}
        ranks={ranksWithIcons}
        ticketUrl={process.env.DISCORD_TICKET_URL ?? ""}
      />
      <SiteFooter />
    </>
  );
}
