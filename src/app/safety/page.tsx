import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Safety & Scam Prevention | Flower",
  description: "How to verify official Flower communications and avoid impersonation, phishing, and payment scams.",
};

export default function SafetyPage() {
  const invite = process.env.NEXT_PUBLIC_DISCORD_INVITE_URL || "https://discord.gg/fqk6NQ3cjX";

  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <section className="content-section mx-auto w-full max-w-4xl flex-1 px-6 pb-24 pt-40 md:px-12">
        <p className="eyebrow">FLOWER · TRUST & SAFETY</p>
        <h1 className="mt-5 font-serif text-5xl text-[#f1efe9] md:text-6xl">Stay safe around Flower.</h1>
        <p className="mt-7 text-sm leading-8 text-[#aaa99f]">Use these checks whenever someone claims to represent Flower, offers a rank, asks for payment, or sends you a link.</p>

        <div className="mt-12 space-y-9">
          <section className="border border-white/10 bg-white/[0.025] p-6 md:p-8">
            <h2 className="font-serif text-2xl text-[#e9e6dc]">What Flower staff will never ask for</h2>
            <ul className="mt-5 list-disc space-y-3 ps-5 text-sm leading-7 text-[#aaa99f]">
              <li>Your Discord password, email password, one-time code, backup code, authenticator code, session token, or QR login code.</li>
              <li>Remote access to your phone, computer, browser, or account.</li>
              <li>That you disable account security, install an unknown file, or run commands sent in a direct message.</li>
              <li>Payment or account details through an unsolicited direct message.</li>
            </ul>
          </section>

          <section className="border border-white/10 bg-white/[0.025] p-6 md:p-8">
            <h2 className="font-serif text-2xl text-[#e9e6dc]">Verify before you trust</h2>
            <ul className="mt-5 list-disc space-y-3 ps-5 text-sm leading-7 text-[#aaa99f]">
              <li>Open Flower using a saved bookmark or type the official domain yourself. Do not rely on links sent by strangers.</li>
              <li>Join through the official invite linked from this website. Check the server identity and staff roles inside the server; a matching display name or avatar is not proof.</li>
              <li>Keep purchase discussions inside a support ticket opened from the official server. Confirm the exact item, amount, currency, and payment instructions in that ticket before taking action.</li>
              <li>Flower&apos;s website does not need your Discord password, token, or two-factor authentication code.</li>
              <li>Never scan a QR code or authorize an app just because someone says it is needed to verify your rank or receive a reward.</li>
            </ul>
          </section>

          <section className="border border-white/10 bg-white/[0.025] p-6 md:p-8">
            <h2 className="font-serif text-2xl text-[#e9e6dc]">If you suspect a scam</h2>
            <ol className="mt-5 list-decimal space-y-3 ps-5 text-sm leading-7 text-[#aaa99f]">
              <li>Stop replying and do not open more links or files from the sender.</li>
              <li>Do not send money, credentials, codes, tokens, or screenshots containing private information.</li>
              <li>Report the account and message using Discord&apos;s reporting tools, and alert Flower staff through the official server—not through the suspicious account.</li>
              <li>Keep relevant message links and timestamps. Redact passwords, tokens, codes, addresses, and payment details before sharing evidence.</li>
              <li>If you shared credentials or authorized an unfamiliar app, secure your Discord and email accounts using Discord&apos;s official security guidance immediately.</li>
            </ol>
          </section>

          <section className="border border-[#c9b88e]/20 bg-[#c9b88e]/[0.04] p-6 md:p-8">
            <h2 className="font-serif text-2xl text-[#e9e6dc]">Official entry point</h2>
            <p className="mt-4 text-sm leading-7 text-[#aaa99f]">Use this invite to reach the Flower Discord server. Do not trust lookalike servers or unsolicited accounts claiming to be staff.</p>
            <Link href={invite} target="_blank" rel="noopener noreferrer" className="gold-outline mt-6 inline-flex px-6 py-3 text-xs tracking-[0.12em]">Open official Flower Discord</Link>
          </section>

          <p className="text-xs leading-6 text-[#77786f]">This page provides practical safety guidance. It does not replace Discord&apos;s own security controls, and it cannot guarantee that every third-party message, transaction, or interaction is safe.</p>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
