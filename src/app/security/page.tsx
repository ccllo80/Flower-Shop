import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PolicyPageContent } from "@/components/policy-page-content";

export const metadata: Metadata = { title: "Security Reporting | Flower", robots: { index: false, follow: false } };

export default function SecurityPage() {
  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <section className="content-section mx-auto w-full max-w-4xl flex-1 px-6 pb-24 pt-40 md:px-12">
        <PolicyPageContent kind="security" />
      </section>
      <SiteFooter />
    </main>
  );
}
