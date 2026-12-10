"use client";

import { useLocale } from "./locale-provider";

export function CategoryPlaceholder({ title }: { title: string }) {
  const { t } = useLocale();
  return (
    <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden border border-[#c9ad82]/10 bg-[#110d0f]/70 px-6 text-center">
      <div aria-hidden="true" className="hero-glow absolute inset-0 opacity-50" />
      <div className="relative max-w-xl">
        <p className="eyebrow mb-5">{title}</p>
        <h1 className="font-serif text-3xl text-[#eadfdf] md:text-5xl">{t("categoryTitle")}</h1>
        <p className="mt-5 text-sm leading-8 text-[#9f9094]">{t("categoryDescription")}</p>
      </div>
    </div>
  );
}
