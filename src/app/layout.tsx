import type { Metadata } from "next";
import { cookies } from "next/headers";
import { LocaleProvider, type Locale } from "@/components/locale-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flower — A Place for Exclusivity",
  description: "Discover the Flower rank collection.",
  robots: { index: false, follow: false },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();
  const savedLocale = cookieStore.get("flower-locale")?.value;
  const initialLocale: Locale = savedLocale === "ar" ? "ar" : "en";

  return (
    <html lang={initialLocale} dir={initialLocale === "ar" ? "rtl" : "ltr"}>
      <body>
        <LocaleProvider initialLocale={initialLocale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
