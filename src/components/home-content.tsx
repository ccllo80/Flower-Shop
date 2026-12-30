"use client";

import Link from "next/link";
import { useLocale } from "./locale-provider";
import { LineFlower } from "./line-flower";
import styles from "./home.module.css";

const copy = {
  ar: {
    title: ["مساحة تجمع", "اهتماماتك."],
    description: "مجتمع متنوع يجمع الأشخاص حول اهتماماتهم؛ مساحة للتواصل، واكتشاف أشياء جديدة، وصناعة تجارب مشتركة.",
    discover: "اكتشف Flower",
    about: "تعرّف على مجتمعنا",
    signature: "مساحة واحدة، اهتمامات لا تنتهي",
    steps: [
      { title: "سجّل الدخول", body: "بحسابك في Discord، دون كلمة مرور جديدة." },
      { title: "اختر رتبتك", body: "تصفّح التصنيفات وقارن المميزات والأسعار." },
      { title: "افتح تذكرة", body: "أرسل طلبك من خلال سيرفر Flower." },
    ],
  },
  en: {
    title: ["A space for", "your interests."],
    description: "A diverse community that brings people together around their interests: a place to connect, discover new things and create shared experiences.",
    discover: "Discover Flower",
    about: "Get to know our community",
    signature: "One space, endless interests",
    steps: [
      { title: "Sign in", body: "With your Discord account, no new password." },
      { title: "Pick your rank", body: "Browse categories and compare perks and prices." },
      { title: "Open a ticket", body: "Send your request through the Flower server." },
    ],
  },
};

export function HomeContent() {
  const { locale } = useLocale();
  const text = copy[locale];

  return (
    <main className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />
      <section className={styles.hero}>
        <LineFlower className={styles.flower} />
        <div className={styles.copy}>
          <div className={styles.eyebrow}>FLOWER · COMMUNITY</div>
          <h1>{text.title[0]}<br />{text.title[1]}</h1>
          <p className={styles.description}>{text.description}</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/shop"><span>{text.discover}</span><b>↗</b></Link>
            <Link className={styles.secondary} href="/about">{text.about}</Link>
          </div>
        </div>
        <ol className={styles.steps}>
          {text.steps.map((step, index) => (
            <li key={step.title} style={{ animationDelay: `${0.5 + index * 0.12}s` }}>
              <span>{index + 1}</span>
              <strong>{step.title}</strong>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <div className={styles.signature}>{text.signature}</div>
        <div className={styles.cornerNote}>DESIGNED FOR CONNECTION</div>
      </section>
    </main>
  );
}
