import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useLocale } from "@/components/locale-provider";

export const metadata: Metadata = { title: "Security Reporting | Flower", robots: { index: false, follow: false } };

export default function SecurityPage() {
  const { t } = useLocale();
  const invite = process.env.NEXT_PUBLIC_DISCORD_INVITE_URL || "https://discord.gg/fqk6NQ3cjX";
  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <section className="content-section mx-auto w-full max-w-4xl flex-1 px-6 pb-24 pt-40 md:px-12">
        <p className="eyebrow">{t("securityEyebrow")}</p>
        <h1 className="mt-5 font-serif text-5xl text-[#f1efe9] md:text-6xl">{t("securityTitle")}</h1>
        <p className="mt-7 text-sm leading-8 text-[#aaa99f]">{t("securityIntro")}</p>
        <div className="mt-12 space-y-8 text-sm leading-8 text-[#aaa99f]">
          <section className="border border-white/10 bg-white/[0.025] p-6 md:p-8"><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("howToReport")}</h2><ol className="mt-5 list-decimal space-y-3 ps-5"><li>{t("reportStep1")}</li><li>{t("reportStep2")}</li><li>{t("reportStep3")}</li><li>{t("reportStep4")}</li></ol></section>
          <section className="border border-white/10 bg-white/[0.025] p-6 md:p-8"><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("testingBoundaries")}</h2><ul className="mt-5 list-disc space-y-3 ps-5"><li>{t("testOwnSystems")}</li><li>{t("testNoData")}</li><li>{t("testNoDisruption")}</li><li>{t("testNoSocial")}</li><li>{t("testStop")}</li></ul></section>
          <section className="border border-[#c9b88e]/20 bg-[#c9b88e]/[0.04] p-6 md:p-8"><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("officialChannel")}</h2><p className="mt-4">{t("officialChannelText")}</p><Link href={invite} target="_blank" rel="noopener noreferrer" className="gold-outline mt-6 inline-flex px-6 py-3 text-xs tracking-[0.12em]">{t("openOfficialDiscord")}</Link></section>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-xs leading-6 text-[#77786f]">{t("securityDisclaimer")}</p>
      </section>
      <SiteFooter />
    </main>
  );
}
