import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useLocale } from "@/components/locale-provider";

export const metadata: Metadata = { title: "Safety & Scam Prevention | Flower", robots: { index: true, follow: true } };

export default function SafetyPage() {
  const { t } = useLocale();
  const invite = process.env.NEXT_PUBLIC_DISCORD_INVITE_URL || "https://discord.gg/fqk6NQ3cjX";
  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <section className="content-section mx-auto w-full max-w-4xl flex-1 px-6 pb-24 pt-40 md:px-12">
        <p className="eyebrow">{t("safetyEyebrow")}</p>
        <h1 className="mt-5 font-serif text-5xl text-[#f1efe9] md:text-6xl">{t("safetyTitle")}</h1>
        <p className="mt-7 text-sm leading-8 text-[#aaa99f]">{t("safetyIntro")}</p>
        <div className="mt-12 space-y-9">
          <section className="border border-white/10 bg-white/[0.025] p-6 md:p-8"><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("staffNeverAsk")}</h2><ul className="mt-5 list-disc space-y-3 ps-5 text-sm leading-7 text-[#aaa99f]"><li>{t("credentialsNever")}</li><li>{t("remoteAccessNever")}</li><li>{t("unsafeActionNever")}</li><li>{t("paymentNever")}</li></ul></section>
          <section className="border border-white/10 bg-white/[0.025] p-6 md:p-8"><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("verifyBeforeTrust")}</h2><ul className="mt-5 list-disc space-y-3 ps-5 text-sm leading-7 text-[#aaa99f]"><li>{t("verifyDomain")}</li><li>{t("verifyServer")}</li><li>{t("verifyTicket")}</li><li>{t("verifyPassword")}</li><li>{t("verifyQr")}</li></ul></section>
          <section className="border border-white/10 bg-white/[0.025] p-6 md:p-8"><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("suspectedScam")}</h2><ol className="mt-5 list-decimal space-y-3 ps-5 text-sm leading-7 text-[#aaa99f]"><li>{t("scamStop")}</li><li>{t("scamNoShare")}</li><li>{t("scamReport")}</li><li>{t("scamEvidence")}</li><li>{t("scamSecure")}</li></ol></section>
          <section className="border border-[#c9b88e]/20 bg-[#c9b88e]/[0.04] p-6 md:p-8"><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("officialEntry")}</h2><p className="mt-4 text-sm leading-7 text-[#aaa99f]">{t("officialEntryText")}</p><Link href={invite} target="_blank" rel="noopener noreferrer" className="gold-outline mt-6 inline-flex px-6 py-3 text-xs tracking-[0.12em]">{t("openOfficialDiscord")}</Link></section>
          <p className="text-xs leading-6 text-[#77786f]">{t("safetyDisclaimer")}</p>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
