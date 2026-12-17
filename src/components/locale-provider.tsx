"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "en" | "ar";

const messages = {
  en: {
    home: "Home", shop: "Shop", about: "About", login: "Login", logout: "Sign out", admin: "Admin", connecting: "Connecting…",
    tagline: "A place where elegance meets exclusivity.",
    eyebrow: "A world of distinction",
    heroDescription: "A curated collection of exclusive ranks, crafted to make your presence unmistakable.",
    explore: "Explore the collection", discover: "Discover Flower",
    experience: "The Flower experience", elegance: "Elegance in every detail.",
    experienceDescription: "More than a collection. A carefully shaped identity for those who value distinction.",
    discord: "Discord Server", created: "Created by: Elireth", rights: "All rights reserved.",
    shopEyebrow: "The collection", shopTitle: "Find your distinction.",
    shopDescription: "Explore the collections curated for the Flower community.",
    emptyTitle: "The collection is being curated.",
    emptyDescription: "Our ranks will appear here soon. Check back for the full Flower collection.",
    aboutEyebrow: "Our identity", aboutTitle: "A quieter kind of distinction.",
    aboutDescription: "Flower is built around identity, community, and the details that make an experience feel personal. Every rank is designed to belong to a larger story.",
    aboutNote: "The collection is currently being prepared. More details will be revealed here soon.",
    loginEyebrow: "Your Flower identity", loginTitle: "Welcome to Flower.",
    loginDescription: "Sign in with Discord to enter the store and explore the collection.",
    continueDiscord: "Continue with Discord", loginError: "Unable to start Discord sign-in. Please try again.",
    loginNote: "Discord sign-in will be connected when the OAuth credentials are configured.",
    backHome: "Back to home", categoryTitle: "A collection in the making",
    categoryDescription: "This category is being prepared. Its ranks and details will appear here soon.",
    notFoundTitle: "This page could not be found.", notFoundDescription: "The page may have moved, or the address may be incorrect.", goShop: "Explore the shop",
    backToShop: "Back to shop", rankDetails: "Rank details", perksPermissions: "Perks & permissions", closeDetails: "Close", showDetails: "Details", requestDiscord: "Request through Discord", ticketNotConfigured: "The Discord ticket destination will be added later.",
  },
  ar: {
    home: "الرئيسية", shop: "المتجر", about: "عن Flower", login: "تسجيل الدخول", logout: "تسجيل الخروج", admin: "الإدارة", connecting: "جارٍ الاتصال...",
    tagline: "حيث تلتقي الأناقة بالتميّز.",
    eyebrow: "عالم من التميّز",
    heroDescription: "مجموعة مختارة من الرتب الحصرية، صُممت لتمنح حضورك هوية لا تُنسى.",
    explore: "استكشف المجموعة", discover: "اكتشف Flower",
    experience: "تجربة Flower", elegance: "الأناقة في كل تفصيل.",
    experienceDescription: "ليست مجرد مجموعة، بل هوية صُممت بعناية لمن يقدّرون التميّز.",
    discord: "سيرفر Discord", created: "تنفيذ: Elireth", rights: "جميع الحقوق محفوظة.",
    shopEyebrow: "المجموعة", shopTitle: "اختر ما يميّزك.",
    shopDescription: "استكشف المجموعات المختارة لمجتمع Flower.",
    emptyTitle: "نعمل على تجهيز المجموعة.",
    emptyDescription: "ستظهر رتبنا هنا قريباً. عُد لاحقاً لاكتشاف مجموعة Flower كاملة.",
    aboutEyebrow: "هويتنا", aboutTitle: "تميّز بطابع هادئ.",
    aboutDescription: "يقوم Flower على الهوية والمجتمع والتفاصيل التي تجعل التجربة شخصية. كل رتبة جزء من قصة أكبر.",
    aboutNote: "نعمل حالياً على تجهيز المجموعة، وستُضاف التفاصيل هنا قريباً.",
    loginEyebrow: "هويتك في Flower", loginTitle: "أهلاً بك في Flower.",
    loginDescription: "سجّل الدخول عبر Discord للدخول إلى المتجر واستكشاف المجموعة.",
    continueDiscord: "المتابعة عبر Discord", loginError: "تعذّر بدء تسجيل الدخول عبر Discord. حاول مرة أخرى.",
    loginNote: "سيتم نقلك إلى Discord لإتمام تسجيل الدخول بأمان.",
    backHome: "العودة للرئيسية", categoryTitle: "مجموعة قيد الإعداد",
    categoryDescription: "نعمل على تجهيز هذا التصنيف. ستظهر الرتب وتفاصيلها هنا قريباً.",
    notFoundTitle: "لم نتمكن من العثور على الصفحة.", notFoundDescription: "ربما تغيّر مكان الصفحة أو أن العنوان غير صحيح.", goShop: "استكشف المتجر",
    backToShop: "العودة إلى المتجر", rankDetails: "تفاصيل الرتبة", perksPermissions: "المزايا والصلاحيات", closeDetails: "إغلاق", showDetails: "التفاصيل", requestDiscord: "متابعة الطلب عبر Discord", ticketNotConfigured: "سيُضاف رابط تذكرة Discord لاحقاً.",
  },
} as const;

type MessageKey = keyof typeof messages.en;

type LocaleContextValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children, initialLocale = "ar" }: { children: React.ReactNode; initialLocale?: Locale }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.cookie = `flower-locale-v2=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }, [locale]);

  const value = useMemo<LocaleContextValue>(() => ({
    locale,
    dir: locale === "ar" ? "rtl" : "ltr",
    setLocale: setLocaleState,
    t: (key) => messages[locale][key],
  }), [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}
