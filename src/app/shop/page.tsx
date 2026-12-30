import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ShopContent } from "@/components/shop-content";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function ShopPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("id, name, slug, description, theme_key")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  return (
    <>
      <SiteHeader />
      <ShopContent categories={data ?? []} />
      <SiteFooter />
    </>
  );
}
