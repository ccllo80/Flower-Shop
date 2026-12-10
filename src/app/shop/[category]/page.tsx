import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CategoryPlaceholder } from "@/components/category-placeholder";

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const title = decodeURIComponent(category).replace(/[-_]+/g, " ");
  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-28 pt-44 md:px-12">
        <Link href="/shop" className="mb-10 text-xs tracking-[0.16em] text-[#a99a9d] transition-colors hover:text-[#c9ad82]">← Back to shop</Link>
        <CategoryPlaceholder title={title} />
      </section>
      <SiteFooter />
    </main>
  );
}
