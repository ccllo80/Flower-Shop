import type { Metadata } from "next";
import { cookies } from "next/headers";
import { LocaleProvider, type Locale } from "@/components/locale-provider";
import { ThemeProvider, type Theme } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flower — A Place for Exclusivity",
  description: "Discover the Flower community and rank collection.",
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();
  const savedLocale = cookieStore.get("flower-locale")?.value;
  const initialLocale: Locale = savedLocale === "en" ? "en" : "ar";
  const savedTheme = cookieStore.get("flower-theme")?.value;
  const initialTheme: Theme = savedTheme === "dark" ? "dark" : "light";

  return (
    <html lang={initialLocale} dir={initialLocale === "ar" ? "rtl" : "ltr"} data-theme={initialTheme}>
      <body>
        <ThemeProvider initialTheme={initialTheme}>
          <LocaleProvider initialLocale={initialLocale}>{children}</LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
