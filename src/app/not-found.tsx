"use client";

import { LineFlower } from "@/components/line-flower";
import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function NotFound() {
  const { t } = useLocale();

  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <section className="relative flex flex-1 items-center justify-center px-6 pb-20 pt-28 text-center">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-full max-w-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="relative max-w-xl">
          <LineFlower className="page-flower" />
          <p className="eyebrow">404 / Flower</p>
          <h1 className="mt-6 font-serif text-4xl font-normal text-[#f1efe9] md:text-6xl">{t("notFoundTitle")}</h1>
          <p className="mt-6 text-sm leading-8 text-[#aaa99f]">{t("notFoundDescription")}</p>
          <Link href="/shop" className="btn-primary mt-10 px-8 py-3.5 text-sm">{t("goShop")}</Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
