"use client";

import { useLocale } from "@/components/locale-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function ShopPage() {
  const { t } = useLocale();
  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-28 pt-44 md:px-12">
        <p className="eyebrow">{t("shopEyebrow")}</p>
        <h1 className="mt-5 font-serif text-5xl font-normal text-[#f0e7e7] md:text-7xl">{t("shopTitle")}</h1>
        <p className="mt-6 max-w-2xl text-sm leading-8 text-[#a99a9d]">{t("shopDescription")}</p>
        <div className="relative mt-16 flex min-h-[300px] items-center justify-center overflow-hidden border border-[#c9ad82]/10 bg-[#110d0f]/70 px-6 text-center">
          <div aria-hidden="true" className="hero-glow absolute inset-0 opacity-50" />
          <div className="relative max-w-lg">
            <span className="mx-auto mb-6 block h-px w-20 bg-gradient-to-r from-transparent via-[#c9ad82]/60 to-transparent" />
            <h2 className="font-serif text-2xl text-[#e8dada] md:text-3xl">{t("emptyTitle")}</h2>
            <p className="mt-4 text-sm leading-7 text-[#948589]">{t("emptyDescription")}</p>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
