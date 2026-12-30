import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";
import { DiscordAvatar } from "@/components/discord-avatar";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { createClient } from "@/lib/supabase/server";
import { getDiscordUserId } from "@/lib/auth";
import { getLiveDiscordProfile } from "@/lib/discord-profile";

export const metadata = { robots: { index: false, follow: false } };

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user || !getDiscordUserId(data.user)) redirect("/login?next=/profile");

  const profile = await getLiveDiscordProfile(data.user);
  const cookieStore = await cookies();
  const isArabic = cookieStore.get("flower-locale")?.value !== "en";

  return (
    <main className="site-shell flex min-h-screen flex-col">
      <SiteHeader />
      <section className="content-section mx-auto flex w-full max-w-5xl flex-1 flex-col items-center px-6 pb-28 pt-36 md:px-12">
        <p className="eyebrow">{isArabic ? "هويتك في FLOWER" : "YOUR FLOWER IDENTITY"}</p>
        <h1 className="mt-5 text-center font-serif text-4xl font-normal text-[#f1efe9] md:text-6xl">
          {isArabic ? "ملفك الشخصي" : "Your profile"}
        </h1>
        <div className="profile-panel mt-12 w-full max-w-3xl overflow-hidden border px-7 py-10 text-center md:px-14 md:py-14">
          <div className="profile-portrait mx-auto">
            <DiscordAvatar src={profile.avatarUrl} alt={profile.displayName} size={56} />
          </div>
          <h2 className="mt-8 font-serif text-3xl text-[#f1efe9] md:text-4xl">{profile.displayName}</h2>
          <p className="mt-3 text-sm tracking-[.08em] text-[#aaa99f]"><bdi dir="ltr">@{profile.username}</bdi></p>
          <div className="fine-line mx-auto my-9 max-w-xs" />
          <div className="profile-meta mx-auto grid max-w-xl gap-4 text-start sm:grid-cols-2">
            <div className="profile-meta-item">
              <span>{isArabic ? "الاسم الظاهر" : "Display name"}</span>
              <strong><bdi>{profile.displayName}</bdi></strong>
            </div>
            <div className="profile-meta-item">
              <span>{isArabic ? "اسم المستخدم" : "Username"}</span>
              <strong><bdi dir="ltr">@{profile.username}</bdi></strong>
            </div>
          </div>
          <Link href="/shop" className="gold-outline mt-10 inline-flex px-7 py-3 text-xs">{isArabic ? "العودة إلى المتجر" : "Back to shop"}</Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
