import { AdminWorkspace } from "@/components/admin-workspace";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function AdminPage() {
  return (
    <>
      <SiteHeader />
      <main className="site-shell min-h-screen px-6 pb-24 pt-36">
        <AdminWorkspace />
      </main>
      <SiteFooter />
    </>
  );
}
