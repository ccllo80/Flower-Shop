"use client";

import Link from "next/link";
import { useLocale } from "./locale-provider";

export function SiteFooter({ minimal = false }: { minimal?: boolean }) {
  const { t } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.07] bg-[#080607]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-12">
        <div>
          <Link href="/" className="font-serif text-2xl tracking-[0.12em] text-[#c9ad82]">Flower</Link>
          <p className="mt-2 text-xs text-[#827477]">{t("tagline")}</p>
        </div>
        {!minimal && <div className="flex flex-wrap gap-x-7 gap-y-3 text-xs text-[#a99a9d]">
          <Link className="transition-colors hover:text-[#c9ad82]" href="/">{t("home")}</Link>
          <Link className="transition-colors hover:text-[#c9ad82]" href="/shop">{t("shop")}</Link>
          <Link className="transition-colors hover:text-[#c9ad82]" href="/about">{t("about")}</Link>
          {process.env.NEXT_PUBLIC_DISCORD_INVITE_URL ? (
            <a className="transition-colors hover:text-[#c9ad82]" href={process.env.NEXT_PUBLIC_DISCORD_INVITE_URL} target="_blank" rel="noreferrer" aria-label={t("discord")}>{t("discord")}</a>
          ) : (
            <span className="text-[#65595d]" aria-disabled="true">{t("discord")}</span>
          )}
        </div>}
        <p className="text-[0.68rem] tracking-wide text-[#827477]">{t("created")}</p>
      </div>
      <div className="border-t border-white/[0.05] py-4 text-center text-[0.65rem] text-[#675b5e]">
        © {year} Flower. {t("rights")}
      </div>
    </footer>
  );
}
