"use client";

import Link from "next/link";
import { LineFlower } from "@/components/line-flower";
import { useLocale } from "@/components/locale-provider";
import { SiteHeader } from "@/components/site-header";

export default function AuthCodeErrorPage() {
  const { locale } = useLocale();
  const text = locale === "ar"
    ? { eyebrow: "المصادقة", title: "تعذّر إكمال تسجيل الدخول.", body: "ربما انتهت صلاحية رابط الدخول أو تعذّر التحقق منه. ارجع إلى صفحة الدخول وحاول مرة أخرى. لا تشارك رابط الدخول أو رمز التحقق مع أي شخص.", back: "العودة إلى تسجيل الدخول" }
    : { eyebrow: "Authentication", title: "Sign-in could not be completed.", body: "The sign-in link may have expired or could not be verified. Return to the login page and try again. Never share a sign-in link or verification code with anyone.", back: "Return to login" };

  return (
    <main className="site-shell flex min-h-screen items-center justify-center px-6 pt-20">
      <SiteHeader minimal />
      <div className="glass max-w-lg px-8 py-10 text-center">
        <LineFlower className="page-flower" />
        <p className="eyebrow">{text.eyebrow}</p>
        <h1 className="mt-5 font-serif text-3xl text-[#f1efe9]">{text.title}</h1>
        <p className="mt-5 text-sm leading-8 text-[#aaa99f]">{text.body}</p>
        <Link href="/login" className="btn-primary mt-8 px-7 py-3.5 text-sm">{text.back}</Link>
      </div>
    </main>
  );
}
