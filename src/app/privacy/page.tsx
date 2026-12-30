import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useLocale } from "@/components/locale-provider";

export const metadata: Metadata = { title: "Privacy | Flower", robots: { index: true, follow: true } };

export default function PrivacyPage() {
  const { t } = useLocale();
  const invite = process.env.NEXT_PUBLIC_DISCORD_INVITE_URL || "https://discord.gg/fqk6NQ3cjX";
  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <section className="content-section mx-auto w-full max-w-4xl flex-1 px-6 pb-24 pt-40 md:px-12">
        <p className="eyebrow">{t("privacyEyebrow")}</p>
        <h1 className="mt-5 font-serif text-5xl text-[#f1efe9] md:text-6xl">{t("privacyTitle")}</h1>
        <p className="mt-7 text-sm leading-8 text-[#aaa99f]">{t("privacyIntro")}</p>
        <div className="mt-10 space-y-8 text-sm leading-8 text-[#aaa99f]">
          <section><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("privacyInformation")}</h2><p className="mt-3">{t("privacyInformationText")}</p></section>
          <section><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("privacyUse")}</h2><p className="mt-3">{t("privacyUseText")}</p></section>
          <section><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("privacyProviders")}</h2><p className="mt-3">{t("privacyProvidersText")}</p></section>
          <section><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("privacyChoices")}</h2><p className="mt-3">{t("privacyChoicesText")}</p></section>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-xs leading-6 text-[#77786f]">{t("privacyLegalNote")}</p>
      </section>
      <SiteFooter />
    </main>
  );
}
