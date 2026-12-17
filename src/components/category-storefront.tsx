"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useLocale } from "@/components/locale-provider";

type Rank = {
  id: string;
  name: string;
  price_amount: number;
  currency_code: string | null;
  short_description: string;
  description: string;
  perks: string[];
  iconUrl: string | null;
};

type Category = {
  name: string;
  description: string;
  theme_key: string;
};

export function CategoryStorefront({
  category,
  ranks,
  ticketUrl,
}: {
  category: Category;
  ranks: Rank[];
  ticketUrl: string;
}) {
  const { locale, t } = useLocale();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <main className={`site-shell category-page category-${safeTheme(category.theme_key)} min-h-screen`}>
      <section className="mx-auto max-w-6xl px-6 pb-28 pt-44 md:px-12">
        <Link href="/shop" className="mb-12 inline-block text-xs tracking-[0.16em] text-[#a99a9d] transition-colors hover:text-[#c9ad82]">← {t("backToShop")}</Link>
        <p className="eyebrow">{t("shopEyebrow")}</p>
        <h1 className="mt-5 font-serif text-5xl font-normal text-[#f0e7e7] md:text-7xl">{category.name}</h1>
        {category.description && <p className="mt-6 max-w-2xl text-sm leading-8 text-[#a99a9d]">{category.description}</p>}

        {ranks.length > 0 ? (
          <div className="mt-16 grid gap-4">
            {ranks.map((rank, index) => {
              const expanded = expandedId === rank.id;
              return (
                <article key={rank.id} className={`rank-card overflow-hidden border transition-colors duration-300 ${expanded ? "border-[#c9ad82]/40 bg-[#160e11]" : "border-white/[0.08] bg-[#110d0f]/80 hover:border-[#9b2948]/50"}`}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setExpandedId(expanded ? null : rank.id)}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left md:gap-6 md:px-8 md:py-6"
                  >
                    <span className="text-[0.62rem] tracking-[0.18em] text-[#816d73]" dir="ltr">{new Intl.NumberFormat(locale === "ar" ? "ar-IQ" : "en-US", { minimumIntegerDigits: 2, useGrouping: false }).format(index + 1)}</span>
                    {rank.iconUrl ? (
                      <span
                        role="img"
                        aria-label={`${rank.name} icon`}
                        className="h-11 w-11 shrink-0 bg-center bg-no-repeat"
                        style={{ backgroundImage: `url("${rank.iconUrl}")`, backgroundSize: "contain" }}
                      />
                    ) : (
                      <span aria-hidden="true" className="h-11 w-11 shrink-0 border border-[#c9ad82]/20 bg-[#6f122d]/10" />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-serif text-xl text-[#eadfdf] md:text-2xl">{rank.name}</span>
                      {rank.short_description && <span className="mt-1 block truncate text-xs text-[#8e7e83]">{rank.short_description}</span>}
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block text-sm text-[#c9ad82]" dir="ltr">{formatPrice(rank.price_amount, rank.currency_code, locale)}</span>
                      <span className="mt-1 block text-[0.58rem] tracking-[0.15em] text-[#78696e] uppercase">{expanded ? t("closeDetails") : t("showDetails")}</span>
                    </span>
                    {expanded ? <ChevronUp size={17} className="shrink-0 text-[#c9ad82]" /> : <ChevronDown size={17} className="shrink-0 text-[#8d7a80]" />}
                  </button>

                  {expanded && (
                    <div className="rank-details border-t border-[#c9ad82]/10 px-6 py-7 md:px-8 md:py-8">
                      <div className="grid gap-8 md:grid-cols-[1fr_0.8fr]">
                        <div>
                          <p className="eyebrow mb-4">{t("rankDetails")}</p>
                          <p className="whitespace-pre-line text-sm leading-8 text-[#b5a5a9]">{rank.description || rank.short_description}</p>
                        </div>
                        {rank.perks.length > 0 && (
                          <div>
                            <p className="eyebrow mb-4">{t("perksPermissions")}</p>
                            <ul className="space-y-3">
                              {rank.perks.map((perk, perkIndex) => (
                                <li key={perkIndex} className="flex gap-3 text-sm leading-6 text-[#b5a5a9]">
                                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#b52649]" />
                                  {perk}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                      {ticketUrl ? (
                        <a href={ticketUrl} target="_blank" rel="noreferrer" className="gold-outline mt-8 inline-flex items-center justify-center px-7 py-3 text-[0.65rem] tracking-[0.18em] uppercase">
                          {t("requestDiscord")}
                        </a>
                      ) : (
                        <p className="mt-8 text-xs text-[#8b7b80]">{t("ticketNotConfigured")}</p>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-16 border border-dashed border-white/10 bg-[#110d0f]/60 px-6 py-16 text-center">
            <h2 className="font-serif text-2xl text-[#eadfdf]">{t("emptyTitle")}</h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#948589]">{t("categoryDescription")}</p>
          </div>
        )}
      </section>
    </main>
  );
}

function formatPrice(amount: number, currency: string | null, locale: string) {
  const formatted = new Intl.NumberFormat(locale === "ar" ? "ar-IQ" : "en-US", {
    maximumFractionDigits: 2,
  }).format(amount);
  return currency ? `${formatted} ${currency}` : formatted;
}

function safeTheme(value: string) {
  return ["crimson", "burgundy", "wine", "dark-rose"].includes(value) ? value : "crimson";
}
