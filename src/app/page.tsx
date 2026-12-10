import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const year = new Date().getFullYear();

export default function HomePage() {
  return (
    <main className="site-shell">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#090708]/75 backdrop-blur-xl">
        <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-6 md:px-12">
          <a href="/" aria-label="Flower home" className="font-serif text-[1.7rem] tracking-[0.12em] text-[#c9ad82]">
            Flower<span className="text-[#a32647]">.</span>
          </a>

          <div className="hidden items-center gap-10 md:flex">
            <a className="nav-link" href="/">Home</a>
            <a className="nav-link" href="/shop">Shop</a>
            <a className="nav-link" href="/about">About</a>
          </div>

          <div className="flex items-center gap-3">
            <button className="nav-link hidden px-2 py-2 sm:block" type="button" aria-label="Change language">
              EN
            </button>
            <a href="/login" className="gold-outline rounded-sm px-5 py-2.5 text-[0.68rem] tracking-[0.2em] uppercase">
              Login
            </a>
          </div>
        </nav>
      </header>

      <section className="relative flex min-h-[780px] items-center justify-center px-6 pb-20 pt-32 md:min-h-[900px]">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute left-1/2 top-[42%] h-[620px] w-[min(100%,1000px)] -translate-x-1/2 -translate-y-1/2" />
        <div aria-hidden="true" className="pointer-events-none absolute left-[-8%] top-[27%] hidden h-[470px] w-[360px] rotate-[-18deg] opacity-[0.12] md:block">
          <FloralOrnament />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute right-[-8%] top-[27%] hidden h-[470px] w-[360px] rotate-[18deg] scale-x-[-1] opacity-[0.12] md:block">
          <FloralOrnament />
        </div>

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
          <p className="eyebrow mb-8">A world of distinction</p>
          <h1 className="hero-title text-[clamp(4.8rem,14vw,10.8rem)] leading-[0.92] text-[#f2e9e8]">
            Flower
          </h1>
          <div className="fine-line mt-10 w-40" />
          <p className="mt-9 max-w-xl text-sm leading-8 text-[#b8aaad] md:text-base">
            A curated collection of exclusive ranks, crafted to make your presence unmistakable.
          </p>
          <a
            href="/shop"
            className="group mt-12 inline-flex items-center gap-5 border border-[#9b2948]/70 bg-[#6f122d]/20 px-8 py-4 text-[0.7rem] tracking-[0.22em] text-[#f1dfe3] uppercase transition-all duration-300 hover:border-[#c9ad82]/70 hover:bg-[#76152f]/35"
          >
            Explore the collection
            <ArrowUpRight size={15} className="text-[#c9ad82] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
          <div className="mt-24 flex items-center gap-3 text-[0.62rem] tracking-[0.2em] text-[#827477] uppercase">
            <ArrowDownRight size={13} className="text-[#a32647]" />
            Discover Flower
          </div>
        </div>

        <div aria-hidden="true" className="absolute bottom-0 left-1/2 h-px w-[min(82%,900px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#9b2948]/40 to-transparent" />
      </section>

      <section id="about" className="mx-auto max-w-5xl px-6 py-24 text-center md:py-32">
        <p className="eyebrow mb-5">The Flower experience</p>
        <h2 className="font-serif text-3xl font-normal text-[#eadfdf] md:text-5xl">
          Elegance in every detail.
        </h2>
        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#9f9094]">
          More than a collection. A carefully shaped identity for those who value distinction.
        </p>
      </section>

      <footer className="border-t border-white/[0.07] bg-[#080607]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-12">
          <div>
            <p className="font-serif text-2xl tracking-[0.12em] text-[#c9ad82]">Flower</p>
            <p className="mt-2 text-xs text-[#827477]">A place where elegance meets exclusivity.</p>
          </div>
          <div className="flex flex-wrap gap-x-7 gap-y-3 text-xs text-[#a99a9d]">
            <a className="transition-colors hover:text-[#c9ad82]" href="/">Home</a>
            <a className="transition-colors hover:text-[#c9ad82]" href="/shop">Shop</a>
            <a className="transition-colors hover:text-[#c9ad82]" href="/about">About</a>
            <a className="transition-colors hover:text-[#c9ad82]" href="#" aria-label="Flower Discord server">Discord Server</a>
          </div>
          <p className="text-[0.68rem] tracking-wide text-[#827477]">Created by: Elireth</p>
        </div>
        <div className="border-t border-white/[0.05] py-4 text-center text-[0.65rem] text-[#675b5e]">
          © {year} Flower. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

function FloralOrnament() {
  return (
    <svg viewBox="0 0 360 470" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
      <g stroke="#b52b4f" strokeWidth="1.1">
        <path d="M180 450C145 370 225 310 174 238C139 188 135 120 180 20" />
        <path d="M174 240C104 224 68 173 78 123C128 135 164 175 174 240Z" />
        <path d="M180 300C248 276 286 225 278 174C229 189 193 234 180 300Z" />
        <path d="M151 190C115 160 111 112 137 80C171 111 177 154 151 190Z" />
        <path d="M198 360C252 345 282 310 281 270C239 280 208 313 198 360Z" />
        <path d="M180 20C150 51 149 83 180 111C211 83 210 51 180 20Z" />
        <path d="M180 20C162 55 163 83 180 111C197 83 198 55 180 20Z" />
        <path d="M78 123C112 134 145 172 174 240" />
        <path d="M278 174C241 191 207 237 180 300" />
      </g>
      <g fill="#b52b4f" fillOpacity=".35">
        <circle cx="180" cy="20" r="3" />
        <circle cx="174" cy="240" r="2.5" />
        <circle cx="180" cy="450" r="2.5" />
      </g>
    </svg>
  );
}
