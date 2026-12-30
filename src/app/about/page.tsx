"use client";

import { LineFlower } from "@/components/line-flower";
import { useLocale } from "@/components/locale-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollReveal } from "@/components/scroll-reveal";

export default function AboutPage() {
  const { t } = useLocale();
  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <section className="content-section relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pb-28 pt-28 md:px-12">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-full -translate-x-1/2 -translate-y-1/2" />
        <ScrollReveal className="relative max-w-3xl">
          <LineFlower className="page-flower" />
          <p className="eyebrow">{t("aboutEyebrow")}</p>
          <h1 className="mt-6 font-serif text-5xl font-normal leading-tight text-[#f1efe9] md:text-7xl">{t("aboutTitle")}</h1>
          <p className="mt-8 max-w-2xl text-base leading-9 text-[#b8b5aa]">{t("aboutDescription")}</p>
          <div className="fine-line mt-12 w-40" />
          <p className="glass mt-8 p-5 text-sm leading-8 text-[#93938a]">{t("aboutNote")}</p>
        </ScrollReveal>
      </section>
      <SiteFooter />
    </main>
  );
}
