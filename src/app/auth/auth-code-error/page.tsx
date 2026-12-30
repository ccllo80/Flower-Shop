import Link from "next/link";

export default function AuthCodeErrorPage() {
  return (
    <main className="site-shell flex min-h-screen items-center justify-center px-6">
      <div className="max-w-lg border border-[#c9b88e]/15 bg-[#151716]/80 p-10 text-center">
        <p className="eyebrow">Authentication</p>
        <h1 className="mt-5 font-serif text-3xl text-[#f1efe9]">Sign-in could not be completed.</h1>
        <p className="mt-5 text-sm leading-8 text-[#aaa99f]">The sign-in link may have expired or could not be verified. Return to the login page and try again. Never share a sign-in link or verification code with anyone.</p>
        <Link href="/login" className="gold-outline mt-8 inline-flex px-6 py-3 text-xs tracking-[0.15em] uppercase">Return to login</Link>
      </div>
    </main>
  );
}
