"use client";

import Link from "next/link";
import { useLocale } from "./locale-provider";
import styles from "./home.module.css";

const copy = {
  ar: {
    title: ["مساحة تجمع", "اهتماماتك."],
    description: "مجتمع متنوع يجمع الأشخاص حول اهتماماتهم؛ مساحة للتواصل، واكتشاف أشياء جديدة، وصناعة تجارب مشتركة.",
    discover: "اكتشف Flower",
    about: "تعرّف على مجتمعنا",
    signature: "مساحة واحدة، اهتمامات لا تنتهي",
  },
  en: {
    title: ["A space for", "your interests."],
    description: "A diverse community that brings people together around their interests: a place to connect, discover new things and create shared experiences.",
    discover: "Discover Flower",
    about: "Get to know our community",
    signature: "One space, endless interests",
  },
};

export function HomeContent() {
  const { locale } = useLocale();
  const text = copy[locale];

  return (
    <main className={styles.page}>
      <div className={styles.architecture} aria-hidden="true">
        <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".52" stopColor="#eeede8"/><stop offset="1" stopColor="#d8d7d1"/></linearGradient>
          <linearGradient id="inner" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff"/><stop offset=".58" stopColor="#f1f0eb"/><stop offset="1" stopColor="#d9d8d2"/></linearGradient>
          <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#d8d7d1"/><stop offset=".35" stopColor="#f2f1ec"/><stop offset="1" stopColor="#e6e5df"/></linearGradient>
          <linearGradient id="light" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff8e9" stopOpacity=".05"/><stop offset=".48" stopColor="#f4d9b2" stopOpacity=".88"/><stop offset="1" stopColor="#d8a878" stopOpacity=".08"/></linearGradient>
          <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="22"/></filter>
          <filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="34"/></filter>
          </defs>
          <rect width="1600" height="1000" fill="#e9e8e2"/>
          <path d="M0 0H1600V1000H0Z" fill="url(#wall)"/>
          <ellipse cx="1040" cy="590" rx="420" ry="190" fill="#c9c7bf" opacity=".38" filter="url(#shadow)"/>
          <path d="M0 0H1600V188C1388 174 1255 207 1120 278C1004 339 906 374 772 365C594 353 498 268 345 247C204 228 88 290 0 350Z" fill="url(#inner)"/>
          <path d="M0 0H460C386 108 346 218 380 322C416 432 555 499 708 492C902 483 1005 355 1155 304C1320 248 1466 294 1600 382V0Z" fill="#f8f7f3" opacity=".86"/>
          <path d="M0 0C110 110 153 248 121 389C90 523 36 601 0 632V0Z" fill="#d9d8d2" opacity=".72"/>
          <path d="M1600 0V1000H1338C1432 847 1475 716 1441 586C1406 450 1296 385 1156 369C1021 354 922 417 824 480C702 559 559 596 414 551C280 509 202 403 229 283C247 202 306 121 386 0Z" fill="url(#wall)"/>
          <path d="M1600 0V1000H1510C1553 824 1558 668 1508 536C1459 407 1364 335 1237 303C1090 266 975 319 858 390C727 470 607 520 474 486C353 455 289 369 307 279C321 205 372 117 447 0Z" fill="#fff" opacity=".65"/>
          <path d="M0 1000V764C155 712 269 692 407 704C570 720 681 788 835 791C1011 796 1110 708 1247 680C1395 650 1514 709 1600 772V1000Z" fill="url(#floor)"/>
          <path d="M0 1000V848C171 785 301 782 430 807C581 837 676 897 842 887C1012 876 1122 787 1270 765C1400 747 1512 790 1600 846V1000Z" fill="#f6f5f0" opacity=".74"/>
          <path d="M0 0H1600V1000H0Z" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="3"/>
          <path d="M558 150C652 81 790 91 887 153C975 210 1034 287 1119 314C1199 339 1275 315 1331 275C1291 364 1197 432 1092 440C961 450 861 383 781 321C690 251 615 232 558 150Z" fill="#fff" opacity=".78"/>
          <path d="M610 194C705 133 808 150 888 205C959 253 1016 316 1096 337C1162 355 1225 337 1271 307C1222 372 1154 407 1075 401C971 393 902 332 823 274C741 214 671 199 610 194Z" fill="url(#light)" filter="url(#glow)" opacity=".9"/>
          <path d="M0 0C95 113 118 237 86 363C58 474 19 542 0 572" fill="none" stroke="#fff" strokeOpacity=".72" strokeWidth="18"/>
          <path d="M1600 1000C1516 865 1490 744 1519 619" fill="none" stroke="#fff" strokeOpacity=".56" strokeWidth="12"/>
          <path d="M420 676C589 699 689 775 845 778C1007 781 1118 690 1257 666" fill="none" stroke="#c7c5bd" strokeOpacity=".34" strokeWidth="2"/>
          <path d="M1040 513C1117 493 1205 493 1288 520" fill="none" stroke="#fff" strokeOpacity=".44" strokeWidth="3"/>
        </svg>
      </div>
      <section className={styles.hero}>
        <div className={styles.copy}>
          <div className={styles.eyebrow}>FLOWER · COMMUNITY</div>
          <h1>{text.title[0]}<br />{text.title[1]}</h1>
          <p className={styles.description}>{text.description}</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/shop"><span>{text.discover}</span><b>↗</b></Link>
            <Link className={styles.secondary} href="/about">{text.about}</Link>
          </div>
        </div>
        <div className={styles.signature}>{text.signature}</div>
        <div className={styles.cornerNote}>DESIGNED FOR CONNECTION</div>
      </section>
    </main>
  );
}
