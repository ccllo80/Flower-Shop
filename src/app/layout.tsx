import type { Metadata } from "next";
import { cookies } from "next/headers";
import { LocaleProvider, type Locale } from "@/components/locale-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flower — متجر الرتب الحصرية",
  description: "اكتشف مجموعة الرتب الحصرية في Flower.",
  robots: { index: false, follow: false },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();
  const savedLocale = cookieStore.get("flower-locale-v2" )?.value;
  const initialLocale: Locale = savedLocale === "en" ? "en" : "ar";

  return (
    <html lang={initialLocale} dir={initialLocale === "ar" ? "rtl" : "ltr"}>
      <body>
        <LocaleProvider initialLocale={initialLocale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
