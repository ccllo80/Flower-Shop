import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PolicyPageContent } from "@/components/policy-page-content";

export const metadata: Metadata = { title: "Privacy | Flower", robots: { index: true, follow: true } };

export default function PrivacyPage() {
  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <section className="content-section mx-auto w-full max-w-4xl flex-1 px-6 pb-24 pt-28 md:px-12">
        <PolicyPageContent kind="privacy" />
      </section>
      <SiteFooter />
    </main>
  );
}
