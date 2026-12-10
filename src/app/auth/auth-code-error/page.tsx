import Link from "next/link";

export default function AuthCodeErrorPage() {
  return (
    <main className="site-shell flex min-h-screen items-center justify-center px-6">
      <div className="max-w-lg border border-[#c9ad82]/15 bg-[#100b0d]/80 p-10 text-center">
        <p className="eyebrow">Authentication</p>
        <h1 className="mt-5 font-serif text-3xl text-[#f0e7e7]">Sign-in could not be completed.</h1>
        <p className="mt-5 text-sm leading-8 text-[#a99a9d]">Please return to the login page and try again. If the issue continues, check the Discord provider and callback URL configuration in Supabase.</p>
        <Link href="/login" className="gold-outline mt-8 inline-flex px-6 py-3 text-xs tracking-[0.15em] uppercase">Return to login</Link>
      </div>
    </main>
  );
}
