"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function LoginPage() {
  const { t } = useLocale();
  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <section className="relative flex flex-1 items-center justify-center px-6 pb-20 pt-36">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-full max-w-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="relative w-full max-w-xl border border-[#c9ad82]/15 bg-[#100b0d]/80 px-7 py-12 text-center md:px-12 md:py-16">
          <p className="eyebrow">{t("loginEyebrow")}</p>
          <h1 className="mt-6 font-serif text-4xl font-normal text-[#f0e7e7] md:text-5xl">{t("loginTitle")}</h1>
          <p className="mx-auto mt-6 max-w-sm text-sm leading-8 text-[#a99a9d]">{t("loginDescription")}</p>
          <button type="button" disabled className="mt-10 w-full cursor-not-allowed border border-[#c9ad82]/30 bg-[#c9ad82]/5 px-6 py-4 text-xs tracking-[0.16em] text-[#c9ad82]/60 uppercase">
            {t("continueDiscord")}
          </button>
          <p className="mt-5 text-xs leading-6 text-[#76696d]">{t("loginNote")}</p>
          <Link href="/" className="mt-8 inline-block text-xs text-[#a99a9d] transition-colors hover:text-[#c9ad82]">{t("backHome")}</Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
