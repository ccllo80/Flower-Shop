import Link from "next/link";

export default function AdminPage() {
  return (
    <main className="site-shell min-h-screen px-6 pb-24 pt-36">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">Flower control room</p>
        <h1 className="mt-5 font-serif text-5xl text-[#f0e7e7] md:text-7xl">Admin dashboard</h1>
        <p className="mt-6 max-w-2xl text-sm leading-8 text-[#a99a9d]">
          The private workspace for managing categories, ranks, descriptions, prices, icons, and display order.
        </p>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <section className="border border-[#c9ad82]/15 bg-[#110d0f]/80 p-7">
            <p className="eyebrow">01 / Categories</p>
            <h2 className="mt-4 font-serif text-2xl text-[#eadfdf]">Category management</h2>
            <p className="mt-3 text-sm leading-7 text-[#948589]">Create categories, edit their details, and arrange their display order.</p>
          </section>
          <section className="border border-[#c9ad82]/15 bg-[#110d0f]/80 p-7">
            <p className="eyebrow">02 / Ranks</p>
            <h2 className="mt-4 font-serif text-2xl text-[#eadfdf]">Rank management</h2>
            <p className="mt-3 text-sm leading-7 text-[#948589]">Manage rank details, pricing, perks, icons, and manual ordering.</p>
          </section>
        </div>
        <Link href="/shop" className="mt-10 inline-block text-xs tracking-[0.15em] text-[#c9ad82] uppercase">Return to store</Link>
      </div>
    </main>
  );
}
