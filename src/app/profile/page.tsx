import { redirect } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProfileView } from "@/components/profile-view";
import { createClient } from "@/lib/supabase/server";
import { getDiscordUserId } from "@/lib/auth";
import { getLiveDiscordProfile } from "@/lib/discord-profile";

export const metadata = { robots: { index: false, follow: false } };

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user || !getDiscordUserId(data.user)) redirect("/login?next=/profile");

  const profile = await getLiveDiscordProfile(data.user);

  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <ProfileView profile={profile} />
      <SiteFooter />
    </main>
  );
}
