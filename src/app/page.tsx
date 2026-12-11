"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { motion, useReducedMotion } from "motion/react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { CinematicEffects } from "@/components/cinematic-effects";

export default function HomePage() {
  const { t } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  return (
    <main className="site-shell">
      <SiteHeader />
      <section className="hero-section relative flex min-h-[780px] items-center justify-center px-6 pb-20 pt-32 md:min-h-[900px]">
        <CinematicEffects />
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute left-1/2 top-[42%] h-[620px] w-[min(100%,1000px)] -translate-x-1/2 -translate-y-1/2" />
        <div aria-hidden="true" className="floral-drift pointer-events-none absolute left-[-8%] top-[27%] hidden h-[470px] w-[360px] rotate-[-18deg] opacity-[0.12] md:block"><FloralOrnament /></div>
        <div aria-hidden="true" className="floral-drift pointer-events-none absolute right-[-8%] top-[27%] hidden h-[470px] w-[360px] rotate-[18deg] scale-x-[-1] opacity-[0.12] md:block"><FloralOrnament /></div>

        <motion.div className="hero-content relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center" initial={shouldReduceMotion ? false : "hidden"} animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.16, delayChildren: 0.18 } } }}>
          <motion.p className="eyebrow mb-8" variants={rise}>{t("eyebrow")}</motion.p>
          <motion.h1 className="hero-title text-[clamp(4.8rem,14vw,10.8rem)] leading-[0.92] text-[#f2e9e8]" variants={titleRise}>Flower</motion.h1>
          <div className="fine-line mt-10 w-40" />
          <motion.p className="mt-9 max-w-xl text-sm leading-8 text-[#b8aaad] md:text-base" variants={rise}>{t("heroDescription")}</motion.p>
          <motion.div variants={rise} whileHover={shouldReduceMotion ? undefined : { y: -4 }} whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}><Link href="/shop" className="hero-cta group mt-12 inline-flex items-center gap-5 border border-[#9b2948]/70 bg-[#6f122d]/20 px-8 py-4 text-[0.7rem] tracking-[0.22em] text-[#f1dfe3] uppercase transition-all duration-300 hover:border-[#c9ad82]/70 hover:bg-[#76152f]/35">
            {t("explore")}
            <ArrowUpRight size={15} className="text-[#c9ad82] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link></motion.div>
          <div className="mt-24 flex items-center gap-3 text-[0.62rem] tracking-[0.2em] text-[#827477] uppercase">
            <ArrowDownRight size={13} className="text-[#a32647]" />{t("discover")}
          </div>
        </motion.div>
        <div aria-hidden="true" className="absolute bottom-0 left-1/2 h-px w-[min(82%,900px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#9b2948]/40 to-transparent" />
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24 text-center md:py-32">
        <ScrollReveal>
        <p className="eyebrow mb-5">{t("experience")}</p>
        <h2 className="font-serif text-3xl font-normal text-[#eadfdf] md:text-5xl">{t("elegance")}</h2>
        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#9f9094]">{t("experienceDescription")}</p>
        </ScrollReveal>
      </section>
      <SiteFooter />
    </main>
  );
}

const rise = { hidden: { opacity: 0, y: 28, filter: "blur(8px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } } };
const titleRise = { hidden: { opacity: 0, y: 48, scale: 0.94, filter: "blur(18px)" }, visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: 1.35, ease: [0.16, 1, 0.3, 1] } } };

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
      </g>
      <g fill="#b52b4f" fillOpacity=".35"><circle cx="180" cy="20" r="3" /><circle cx="174" cy="240" r="2.5" /><circle cx="180" cy="450" r="2.5" /></g>
    </svg>
  );
}
