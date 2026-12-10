import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flower — A Place for Exclusivity",
  description: "Discover the Flower rank collection.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
