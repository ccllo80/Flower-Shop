"use client";

import { useLocale } from "@/components/locale-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DiscordLoginButton } from "@/components/discord-login-button";

export default function LoginPage() {
  const { t } = useLocale();
  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader minimal />
      <section className="relative flex flex-1 items-center justify-center px-6 pb-20 pt-36">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-full max-w-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="relative w-full max-w-xl border border-[#c9ad82]/15 bg-[#100b0d]/80 px-7 py-12 text-center md:px-12 md:py-16">
          <p className="eyebrow">{t("loginEyebrow")}</p>
          <h1 className="mt-6 font-serif text-4xl font-normal text-[#f0e7e7] md:text-5xl">{t("loginTitle")}</h1>
          <p className="mx-auto mt-6 max-w-sm text-sm leading-8 text-[#a99a9d]">{t("loginDescription")}</p>
          <DiscordLoginButton />
        </div>
      </section>
      <SiteFooter minimal />
    </main>
  );
}
