import Link from "next/link";

export default function AuthCodeErrorPage() {
  return (
    <main className="site-shell flex min-h-screen items-center justify-center px-6">
      <div className="max-w-lg border border-[#c9ad82]/15 bg-[#100b0d]/80 p-10 text-center">
        <p className="eyebrow">تسجيل الدخول · Authentication</p>
        <h1 className="mt-5 font-serif text-3xl text-[#f0e7e7]">تعذّر إكمال تسجيل الدخول.</h1>
        <p className="mt-5 text-sm leading-8 text-[#a99a9d]">عُد إلى صفحة تسجيل الدخول وحاول مرة أخرى. إذا استمرت المشكلة، فتحقّق من إعدادات Discord وCallback URL في Supabase.</p>
        <Link href="/login" className="gold-outline mt-8 inline-flex px-6 py-3 text-xs tracking-[0.15em] uppercase">العودة إلى تسجيل الدخول</Link>
      </div>
    </main>
  );
}
