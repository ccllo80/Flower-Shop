"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { ScrollReveal } from "@/components/scroll-reveal";

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  theme_key: string;
};

export function ShopContent({ categories }: { categories: Category[] }) {
  const { t, locale } = useLocale();

  return (
    <main className="site-shell flex min-h-screen flex-col">
      <section className="mx-auto w-full max-w-6xl flex-1 px-6 pb-28 pt-44 md:px-12">
        <ScrollReveal><p className="eyebrow">{t("shopEyebrow")}</p></ScrollReveal>
        <ScrollReveal delay={120}><h1 className="mt-5 font-serif text-5xl font-normal text-[#f0e7e7] md:text-7xl">{t("shopTitle")}</h1></ScrollReveal>
        <ScrollReveal delay={220}><p className="mt-6 max-w-2xl text-sm leading-8 text-[#a99a9d]">{t("shopDescription")}</p></ScrollReveal>

        {categories.length > 0 ? (
          <div className="mt-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {categories.map((category, index) => (
              <ScrollReveal key={category.id} delay={index * 100}>
              <Link
                href={`/shop/${category.slug}`}
                className={`category-card group category-${safeTheme(category.theme_key)} relative flex min-h-[280px] flex-col justify-between overflow-hidden border border-white/[0.08] bg-[#110d0f] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#c9ad82]/40 md:min-h-[320px] md:p-9`}
              >
                <div aria-hidden="true" className="category-art pointer-events-none absolute inset-0" />
                <div className="relative z-10 flex items-start justify-between">
                  <span className="text-[0.62rem] tracking-[0.22em] text-[#c9ad82]/70" dir="ltr">{new Intl.NumberFormat(locale === "ar" ? "ar-IQ" : "en-US", { minimumIntegerDigits: 2, useGrouping: false }).format(index + 1)}</span>
                  <ArrowUpRight size={17} className="text-[#c9ad82]/70 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
                <div className="relative z-10">
                  <h2 className="font-serif text-3xl font-normal text-[#f0e7e7] md:text-4xl">{category.name}</h2>
                  {category.description && <p className="mt-4 max-w-sm text-sm leading-7 text-[#a99a9d]">{category.description}</p>}
                  <span className="mt-7 block text-[0.62rem] tracking-[0.2em] text-[#c9ad82] uppercase">{t("explore")}</span>
                </div>
              </Link>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <ScrollReveal><div className="relative mt-16 flex min-h-[300px] items-center justify-center overflow-hidden border border-[#c9ad82]/10 bg-[#110d0f]/70 px-6 text-center">
            <div aria-hidden="true" className="hero-glow absolute inset-0 opacity-50" />
            <div className="relative max-w-lg">
              <span className="mx-auto mb-6 block h-px w-20 bg-gradient-to-r from-transparent via-[#c9ad82]/60 to-transparent" />
              <h2 className="font-serif text-2xl text-[#e8dada] md:text-3xl">{t("emptyTitle")}</h2>
              <p className="mt-4 text-sm leading-7 text-[#948589]">{t("emptyDescription")}</p>
            </div>
          </div></ScrollReveal>
        )}
      </section>
    </main>
  );
}

function safeTheme(value: string) {
  return ["crimson", "burgundy", "wine", "dark-rose"].includes(value) ? value : "crimson";
}
