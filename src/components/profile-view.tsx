"use client";

import Link from "next/link";
import type { DiscordProfile } from "@/lib/auth";
import { DiscordAvatar } from "./discord-avatar";
import { LineFlower } from "./line-flower";
import { useLocale } from "./locale-provider";

export function ProfileView({ profile }: { profile: DiscordProfile }) {
  const { locale } = useLocale();
  const text = locale === "ar"
    ? { eyebrow: "هويتك في FLOWER", title: "ملفك الشخصي", displayName: "الاسم الظاهر", username: "اسم المستخدم", back: "العودة إلى المتجر" }
    : { eyebrow: "YOUR FLOWER IDENTITY", title: "Your profile", displayName: "Display name", username: "Username", back: "Back to shop" };

  return (
    <section className="content-section mx-auto flex w-full max-w-5xl flex-1 flex-col items-center px-6 pb-24 pt-28 text-center md:px-12">
      <LineFlower className="page-flower" />
      <p className="eyebrow">{text.eyebrow}</p>
      <h1 className="mt-4 font-serif text-4xl text-[#f1efe9] md:text-6xl">{text.title}</h1>
      <div className="profile-panel mt-10 w-full max-w-3xl px-7 py-10 md:px-14 md:py-14">
        <div className="profile-portrait mx-auto">
          <DiscordAvatar src={profile.avatarUrl} alt={profile.displayName} size={56} />
        </div>
        <h2 className="mt-7 font-serif text-3xl text-[#f1efe9] md:text-4xl"><bdi>{profile.displayName}</bdi></h2>
        <p className="mt-2 text-sm tracking-[.08em] text-[#aaa99f]"><bdi dir="ltr">@{profile.username}</bdi></p>
        <div className="fine-line mx-auto my-8 max-w-xs" />
        <div className="mx-auto grid max-w-xl gap-3 text-start sm:grid-cols-2">
          <div className="profile-meta-item glass p-4">
            <span>{text.displayName}</span>
            <strong><bdi>{profile.displayName}</bdi></strong>
          </div>
          <div className="profile-meta-item glass p-4">
            <span>{text.username}</span>
            <strong><bdi dir="ltr">@{profile.username}</bdi></strong>
          </div>
        </div>
        <Link href="/shop" className="btn-primary mt-9 px-8 py-3.5 text-sm">{text.back}</Link>
      </div>
    </section>
  );
}
