"use client";

import { LineFlower } from "@/components/line-flower";
import { useLocale } from "@/components/locale-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DiscordLoginButton } from "@/components/discord-login-button";

export default function LoginPage() {
  const { t } = useLocale();
  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader minimal />
      <section className="relative flex flex-1 items-center justify-center px-6 pb-20 pt-28">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-full max-w-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="relative w-full max-w-xl glass px-7 py-12 text-center md:px-12 md:py-16">
          <LineFlower className="page-flower" />
          <p className="eyebrow">{t("loginEyebrow")}</p>
          <h1 className="mt-6 font-serif text-4xl font-normal text-[#f1efe9] md:text-5xl">{t("loginTitle")}</h1>
          <p className="mx-auto mt-6 max-w-sm text-sm leading-8 text-[#aaa99f]">{t("loginDescription")}</p>
          <DiscordLoginButton />
        </div>
      </section>
      <SiteFooter minimal />
    </main>
  );
}
