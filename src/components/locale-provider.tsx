"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "en" | "ar";

const messages = {
  en: {
    home: "Home", shop: "Shop", about: "About", login: "Login", logout: "Sign out", admin: "Admin", connecting: "Connecting…",
    tagline: "A community for every interest, and a place for everyone.",
    eyebrow: "One community, countless interests",
    heroDescription: "Flower is a diverse community that brings people and interests together. From conversations and games to entertainment, events, and shared experiences, there is always something new to discover.",
    explore: "Explore the collection", discover: "Discover Flower",
    experience: "The Flower community", elegance: "Different interests. One community.",
    experienceDescription: "A welcoming space to meet new people, explore what you enjoy, join activities, and create memorable moments together.",
    discord: "Discord Server", created: "Created by: Elireth", rights: "All rights reserved.",
    shopEyebrow: "The collection", shopTitle: "Find your distinction.",
    shopDescription: "Explore the collections curated for the Flower community.",
    emptyTitle: "The collection is being curated.",
    emptyDescription: "Our ranks will appear here soon. Check back for the full Flower collection.",
    aboutEyebrow: "Our identity", aboutTitle: "A community with room for everyone.",
    aboutDescription: "Flower is a diverse community that brings people together around all kinds of interests. Whether you enjoy conversations, games, entertainment, events, or discovering something new, Flower gives you a place to connect, participate, and feel part of something shared.",
    aboutNote: "Flower grows through its members, their interests, and the experiences they create together.",
    loginEyebrow: "Your Flower identity", loginTitle: "Welcome to Flower.",
    loginDescription: "Sign in with Discord to enter the store and explore the collection.",
    continueDiscord: "Continue with Discord",
    loginNote: "Discord sign-in will be connected when the OAuth credentials are configured.",
    backHome: "Back to home", categoryTitle: "A collection in the making",
    categoryDescription: "This category is being prepared. Its ranks and details will appear here soon.",
    notFoundTitle: "This page could not be found.", notFoundDescription: "The page may have moved, or the address may be incorrect.", goShop: "Explore the shop",
    backToShop: "Back to shop", rankDetails: "Rank details", perksPermissions: "Perks & permissions", closeDetails: "Close", showDetails: "Details", requestDiscord: "Request through Discord", ticketNotConfigured: "The Discord ticket destination will be added later.",
  },
  ar: {
    home: "الرئيسية", shop: "المتجر", about: "عن Flower", login: "تسجيل الدخول", logout: "تسجيل الخروج", admin: "الإدارة", connecting: "جارٍ الاتصال...",
    tagline: "مجتمع يجمع الاهتمامات، ويتّسع للجميع.",
    eyebrow: "مجتمع واحد، واهتمامات لا تُحصى",
    heroDescription: "Flower مجتمع متنوع يجمع الأشخاص واهتماماتهم في مكان واحد؛ من النقاشات والألعاب إلى الترفيه والفعاليات والتجارب المشتركة. هنا ستجد دائماً ما يستحق اكتشافه، وأشخاصاً تشاركهم اهتماماتك.",
    explore: "استكشف المجموعة", discover: "اكتشف Flower",
    experience: "مجتمع Flower", elegance: "اهتمامات مختلفة، ومجتمع واحد.",
    experienceDescription: "مساحة للتعارف واكتشاف اهتمامات جديدة والمشاركة في الأنشطة وصناعة ذكريات وتجارب جميلة مع الآخرين.",
    discord: "سيرفر Discord", created: "تم الإنشاء بواسطة: Elireth", rights: "جميع الحقوق محفوظة.",
    shopEyebrow: "المجموعة", shopTitle: "اختر ما يميّزك.",
    shopDescription: "استكشف المجموعات المختارة لمجتمع Flower.",
    emptyTitle: "نعمل على تجهيز المجموعة.",
    emptyDescription: "ستظهر رتبنا هنا قريباً. عُد لاحقاً لاكتشاف مجموعة Flower كاملة.",
    aboutEyebrow: "هويتنا", aboutTitle: "مجتمع يتّسع للجميع.",
    aboutDescription: "Flower مجتمع متنوع يجمع الأشخاص حول مختلف الاهتمامات. سواء كنت تحب النقاشات أو الألعاب أو الترفيه أو الفعاليات أو اكتشاف أشياء جديدة، ستجد هنا مساحة للتواصل والمشاركة والشعور بأنك جزء من مجتمع واحد.",
    aboutNote: "ينمو Flower بأعضائه واهتماماتهم والتجارب التي يصنعونها معاً.",
    loginEyebrow: "هويتك في Flower", loginTitle: "أهلاً بك في Flower.",
    loginDescription: "سجّل الدخول عبر Discord للدخول إلى المتجر واستكشاف المجموعة.",
    continueDiscord: "المتابعة عبر Discord",
    loginNote: "سيتم ربط تسجيل الدخول عبر Discord بعد إعداد بيانات OAuth.",
    backHome: "العودة للرئيسية", categoryTitle: "مجموعة قيد الإعداد",
    categoryDescription: "نعمل على تجهيز هذا التصنيف. ستظهر الرتب وتفاصيلها هنا قريباً.",
    notFoundTitle: "لم نتمكن من العثور على الصفحة.", notFoundDescription: "ربما تغيّر مكان الصفحة أو أن العنوان غير صحيح.", goShop: "استكشف المتجر",
    backToShop: "العودة إلى المتجر", rankDetails: "تفاصيل الرتبة", perksPermissions: "المميزات والصلاحيات", closeDetails: "إغلاق", showDetails: "التفاصيل", requestDiscord: "اطلب عبر تذكرة Discord", ticketNotConfigured: "سيُضاف رابط تذكرة Discord لاحقاً.",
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

export function LocaleProvider({ children, initialLocale = "en" }: { children: React.ReactNode; initialLocale?: Locale }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.cookie = `flower-locale=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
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
