import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = { title: "Terms | Flower", robots: { index: true, follow: true } };

export default function TermsPage() {
  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <section className="content-section mx-auto w-full max-w-4xl flex-1 px-6 pb-24 pt-40 md:px-12">
        <p className="eyebrow">FLOWER · TERMS</p>
        <h1 className="mt-5 font-serif text-5xl text-[#f1efe9]">Terms of use</h1>
        <p className="mt-7 text-sm leading-8 text-[#aaa99f]">By using Flower&apos;s website or community, you agree to follow these basic rules and the applicable platform rules. Do not use Flower to deceive, threaten, harass, impersonate staff, distribute malware, or interfere with other users&apos; accounts.</p>
        <div className="mt-10 space-y-8 text-sm leading-8 text-[#aaa99f]">
          <section><h2 className="font-serif text-2xl text-[#e9e6dc]">Orders and payments</h2><p className="mt-3">A product, price, currency, availability, and fulfilment details must be confirmed in a support ticket opened through the official Flower Discord server before payment. Do not send payment based on unsolicited direct messages. Keep the ticket and transaction receipt. Any applicable cancellation or refund terms must be disclosed and agreed before payment; contact official support if they are not clear.</p></section>
          <section><h2 className="font-serif text-2xl text-[#e9e6dc]">Account and community safety</h2><p className="mt-3">You are responsible for securing your Discord and email accounts. Flower staff will never ask for passwords, session tokens, one-time codes, backup codes, or QR login codes. Impersonation, phishing, fraudulent payment requests, and attempts to obtain another user&apos;s credentials are prohibited.</p></section>
          <section><h2 className="font-serif text-2xl text-[#e9e6dc]">Third-party services</h2><p className="mt-3">Sign-in and community features may rely on Discord and infrastructure providers. Their services are governed by their own terms and privacy policies. Flower does not control third-party services or messages sent outside its official channels.</p></section>
          <section><h2 className="font-serif text-2xl text-[#e9e6dc]">Changes and contact</h2><p className="mt-3">These terms may be updated when the service changes. The version published on this page is the current website version. For questions, use the official Flower Discord server linked from the website.</p></section>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-xs leading-6 text-[#77786f]">Important: this is a baseline operational policy, not a legal opinion. Before accepting public orders, the operator should add the legally responsible business/person name, applicable jurisdiction, contact details, exact refund/cancellation rules, and any mandatory consumer disclosures after local legal review.</p>
      </section>
      <SiteFooter />
    </main>
  );
}
