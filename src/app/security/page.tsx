import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Security Reporting | Flower",
  description: "How to responsibly report a suspected security issue affecting Flower.",
  robots: { index: false, follow: false },
};

export default function SecurityPage() {
  const invite = process.env.NEXT_PUBLIC_DISCORD_INVITE_URL || "https://discord.gg/fqk6NQ3cjX";

  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <section className="content-section mx-auto w-full max-w-4xl flex-1 px-6 pb-24 pt-40 md:px-12">
        <p className="eyebrow">FLOWER · SECURITY</p>
        <h1 className="mt-5 font-serif text-5xl text-[#f1efe9] md:text-6xl">Report a security concern.</h1>
        <p className="mt-7 text-sm leading-8 text-[#aaa99f]">If you believe you have found a security weakness in a Flower website or service, please report it privately so the team can investigate and reduce risk to members.</p>

        <div className="mt-12 space-y-8 text-sm leading-8 text-[#aaa99f]">
          <section className="border border-white/10 bg-white/[0.025] p-6 md:p-8">
            <h2 className="font-serif text-2xl text-[#e9e6dc]">How to report</h2>
            <ol className="mt-5 list-decimal space-y-3 ps-5">
              <li>Contact the team through the official Flower Discord invite linked below. Ask for the designated private security-report channel or ticket.</li>
              <li>Include the affected page or feature, a concise description, the potential impact, and the steps needed for the team to reproduce the issue safely.</li>
              <li>Share only the minimum evidence needed. Remove passwords, session cookies, access tokens, authentication codes, personal details, and other members&apos; data.</li>
              <li>Allow the team reasonable time to investigate and address the report before sharing technical details publicly.</li>
            </ol>
          </section>

          <section className="border border-white/10 bg-white/[0.025] p-6 md:p-8">
            <h2 className="font-serif text-2xl text-[#e9e6dc]">Testing boundaries</h2>
            <ul className="mt-5 list-disc space-y-3 ps-5">
              <li>Only test systems and accounts that you own or have explicit permission to assess.</li>
              <li>Do not access, change, download, or disclose another person&apos;s information or account.</li>
              <li>Do not disrupt availability, send bulk traffic, perform denial-of-service testing, or attempt persistence or privilege escalation against live services.</li>
              <li>Do not use phishing, impersonation, social engineering, or deception against members or staff.</li>
              <li>Stop testing and report the issue if you encounter information that does not belong to you.</li>
            </ul>
          </section>

          <section className="border border-[#c9b88e]/20 bg-[#c9b88e]/[0.04] p-6 md:p-8">
            <h2 className="font-serif text-2xl text-[#e9e6dc]">Official Flower channel</h2>
            <p className="mt-4">Use the official invite below, then verify the server identity before sharing a report. A display name or avatar alone is not proof that an account represents Flower.</p>
            <Link href={invite} target="_blank" rel="noopener noreferrer" className="gold-outline mt-6 inline-flex px-6 py-3 text-xs tracking-[0.12em]">Open official Flower Discord</Link>
          </section>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-xs leading-6 text-[#77786f]">This policy describes Flower&apos;s preferred reporting process. It is not a contract, a promise of legal immunity, or authorization to test any system. Obtain written permission before conducting security testing.</p>
      </section>
      <SiteFooter />
    </main>
  );
}
