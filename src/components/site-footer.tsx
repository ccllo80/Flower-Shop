"use client";

import Link from "next/link";
import { useLocale } from "./locale-provider";

export function SiteFooter({ minimal = false }: { minimal?: boolean }) {
  const { t } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.07] bg-[#090b0a]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-12">
        <div>
          <Link href="/" dir="ltr" className="font-serif text-2xl tracking-[0.12em] text-[#c9b88e]">Flower</Link>
          <p className="mt-2 text-xs text-[#929188]">{t("tagline")}</p>
        </div>
        {!minimal && <div className="flex flex-wrap gap-x-7 gap-y-3 text-xs text-[#aaa99f]">
          <Link className="transition-colors hover:text-[#c9b88e]" href="/">{t("home")}</Link>
          <Link className="transition-colors hover:text-[#c9b88e]" href="/shop">{t("shop")}</Link>
          <Link className="transition-colors hover:text-[#c9b88e]" href="/about">{t("about")}</Link>
          <Link className="transition-colors hover:text-[#c9b88e]" href="/safety">{t("safety")}</Link>
          <Link className="transition-colors hover:text-[#c9b88e]" href="/security">{t("security")}</Link>
          <Link className="transition-colors hover:text-[#c9b88e]" href="/terms">{t("terms")}</Link>
          <Link className="transition-colors hover:text-[#c9b88e]" href="/privacy">{t("privacy")}</Link>
          {process.env.NEXT_PUBLIC_DISCORD_INVITE_URL ? (
            <a className="transition-colors hover:text-[#c9b88e]" href={process.env.NEXT_PUBLIC_DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer" aria-label={t("discord")}>{t("discord")}</a>
          ) : (
            <span className="text-[#77786f]" aria-disabled="true">{t("discord")}</span>
          )}
        </div>}
        <p className="text-[0.68rem] tracking-wide text-[#929188]">{t("created")}</p>
      </div>
      <div className="border-t border-white/[0.05] py-4 text-center text-[0.65rem] text-[#77786f]">
        © {year} Flower. {t("rights")}
      </div>
    </footer>
  );
}
