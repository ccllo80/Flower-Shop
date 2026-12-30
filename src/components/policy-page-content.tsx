"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";

type PolicyKind = "privacy" | "terms" | "safety" | "security";

export function PolicyPageContent({ kind }: { kind: PolicyKind }) {
  const { t } = useLocale();
  const invite = process.env.NEXT_PUBLIC_DISCORD_INVITE_URL || "https://discord.gg/fqk6NQ3cjX";
  const section = (title: string, body: string) => <section><h2 className="font-serif text-2xl text-[#e9e6dc]">{t(title as never)}</h2><p className="mt-3">{t(body as never)}</p></section>;
  return (
    <>
      <p className="eyebrow">{t((kind + "Eyebrow") as never)}</p>
      <h1 className="mt-5 font-serif text-5xl text-[#f1efe9] md:text-6xl">{t((kind + "Title") as never)}</h1>
      <p className="mt-7 text-sm leading-8 text-[#aaa99f]">{t((kind + "Intro") as never)}</p>
      {kind === "privacy" && <>
        <div className="mt-10 space-y-8 text-sm leading-8 text-[#aaa99f]">
          {section("privacyInformation","privacyInformationText")}
          {section("privacyUse","privacyUseText")}
          {section("privacyProviders","privacyProvidersText")}
          {section("privacyChoices","privacyChoicesText")}
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-xs leading-6 text-[#77786f]">{t("privacyLegalNote")}</p>
      </>}
      {kind === "terms" && <>
        <div className="mt-10 space-y-8 text-sm leading-8 text-[#aaa99f]">
          {section("ordersPayments","ordersPaymentsText")}
          {section("accountSafety","accountSafetyText")}
          {section("thirdPartyServices","thirdPartyServicesText")}
          {section("changesContact","changesContactText")}
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-xs leading-6 text-[#77786f]">{t("termsLegalNote")}</p>
      </>}
      {kind === "safety" && <div className="mt-12 space-y-9 text-sm leading-7 text-[#aaa99f]">
        <section className="border border-white/10 bg-white/[0.025] p-6 md:p-8"><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("staffNeverAsk")}</h2><ul className="mt-5 list-disc space-y-3 ps-5"><li>{t("credentialsNever")}</li><li>{t("remoteAccessNever")}</li><li>{t("unsafeActionNever")}</li><li>{t("paymentNever")}</li></ul></section>
        <section className="border border-white/10 bg-white/[0.025] p-6 md:p-8"><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("verifyBeforeTrust")}</h2><ul className="mt-5 list-disc space-y-3 ps-5"><li>{t("verifyDomain")}</li><li>{t("verifyServer")}</li><li>{t("verifyTicket")}</li><li>{t("verifyPassword")}</li><li>{t("verifyQr")}</li></ul></section>
        <section className="border border-white/10 bg-white/[0.025] p-6 md:p-8"><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("suspectedScam")}</h2><ol className="mt-5 list-decimal space-y-3 ps-5"><li>{t("scamStop")}</li><li>{t("scamNoShare")}</li><li>{t("scamReport")}</li><li>{t("scamEvidence")}</li><li>{t("scamSecure")}</li></ol></section>
        <section className="border border-[#c9b88e]/20 bg-[#c9b88e]/[0.04] p-6 md:p-8"><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("officialEntry")}</h2><p className="mt-4">{t("officialEntryText")}</p><Link href={invite} target="_blank" rel="noopener noreferrer" className="gold-outline mt-6 inline-flex px-6 py-3 text-xs tracking-[0.12em]">{t("openOfficialDiscord")}</Link></section>
        <p className="text-xs">{t("safetyDisclaimer")}</p>
      </div>}
      {kind === "security" && <>
        <div className="mt-12 space-y-8 text-sm leading-8 text-[#aaa99f]">
          <section className="border border-white/10 bg-white/[0.025] p-6 md:p-8"><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("howToReport")}</h2><ol className="mt-5 list-decimal space-y-3 ps-5"><li>{t("reportStep1")}</li><li>{t("reportStep2")}</li><li>{t("reportStep3")}</li><li>{t("reportStep4")}</li></ol></section>
          <section className="border border-white/10 bg-white/[0.025] p-6 md:p-8"><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("testingBoundaries")}</h2><ul className="mt-5 list-disc space-y-3 ps-5"><li>{t("testOwnSystems")}</li><li>{t("testNoData")}</li><li>{t("testNoDisruption")}</li><li>{t("testNoSocial")}</li><li>{t("testStop")}</li></ul></section>
          <section className="border border-[#c9b88e]/20 bg-[#c9b88e]/[0.04] p-6 md:p-8"><h2 className="font-serif text-2xl text-[#e9e6dc]">{t("officialChannel")}</h2><p className="mt-4">{t("officialChannelText")}</p><Link href={invite} target="_blank" rel="noopener noreferrer" className="gold-outline mt-6 inline-flex px-6 py-3 text-xs tracking-[0.12em]">{t("openOfficialDiscord")}</Link></section>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-xs leading-6 text-[#77786f]">{t("securityDisclaimer")}</p>
      </>}
    </>
  );
}
