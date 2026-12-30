import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = { title: "Privacy | Flower", robots: { index: true, follow: true } };

export default function PrivacyPage() {
  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <section className="content-section mx-auto w-full max-w-4xl flex-1 px-6 pb-24 pt-40 md:px-12">
        <p className="eyebrow">FLOWER · PRIVACY</p>
        <h1 className="mt-5 font-serif text-5xl text-[#f1efe9]">Privacy notice</h1>
        <p className="mt-7 text-sm leading-8 text-[#aaa99f]">Flower uses Discord sign-in to authenticate visitors to protected shop and administration areas. The website should only process information needed to provide sign-in, protect the service, and handle a support request or order.</p>
        <div className="mt-10 space-y-8 text-sm leading-8 text-[#aaa99f]">
          <section><h2 className="font-serif text-2xl text-[#e9e6dc]">Information involved</h2><p className="mt-3">When you sign in, Discord provides account identity information needed to establish your session. The website also uses session cookies and preference cookies for theme and language. Hosting and security providers may process technical request data such as IP address, browser details, and timestamps as part of delivering and protecting the service.</p></section>
          <section><h2 className="font-serif text-2xl text-[#e9e6dc]">How information is used</h2><p className="mt-3">Information is used to authenticate access, enforce administrator permissions, remember display preferences, protect the website, and respond to support or order enquiries. Do not send passwords, Discord tokens, authentication codes, or unnecessary sensitive information to Flower staff.</p></section>
          <section><h2 className="font-serif text-2xl text-[#e9e6dc]">Third-party providers</h2><p className="mt-3">Discord, Supabase, and the website hosting provider may process data as part of their services. Their own privacy notices and terms also apply. Flower does not control the data practices of these providers.</p></section>
          <section><h2 className="font-serif text-2xl text-[#e9e6dc]">Your choices and questions</h2><p className="mt-3">You can stop using the website and revoke connected application access through Discord&apos;s account settings. For a privacy request, contact the operator through the official Flower Discord server. Do not post private documents or identity information in public channels.</p></section>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-xs leading-6 text-[#77786f]">Before public launch, the operator must complete this notice with the legal data-controller identity and contact, applicable jurisdiction, lawful basis, specific data categories, retention periods, user-rights process, and any cross-border transfer details. This page is not a substitute for a jurisdiction-specific legal review.</p>
      </section>
      <SiteFooter />
    </main>
  );
}
