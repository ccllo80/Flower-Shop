"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocale } from "./locale-provider";

export function SiteHeader({ minimal = false }: { minimal?: boolean }) {
  const { locale, setLocale, t } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((response) => response.ok ? response.json() as Promise<{ isAdmin?: boolean; isAuthenticated?: boolean }> : { isAdmin: false, isAuthenticated: false })
      .then((result) => {
        if (active) {
          setIsAdmin(result.isAdmin === true);
          setIsAuthenticated(result.isAuthenticated === true);
        }
      })
      .catch(() => {
        if (active) setIsAdmin(false);
      });

    return () => { active = false; };
  }, []);

  const links = [
    { href: "/", label: t("home") },
    { href: "/shop", label: t("shop") },
    { href: "/about", label: t("about") },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#090708]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-6 md:px-12" aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}>
        <Link href="/" aria-label="Flower home" className="font-serif text-[1.7rem] tracking-[0.12em] text-[#c9ad82]">
          Flower<span className="text-[#a32647]">.</span>
        </Link>

        {!minimal && <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => <Link className="nav-link" href={link.href} key={link.href}>{link.label}</Link>)}
          {isAdmin && <Link className="nav-link" href="/admin">{t("admin")}</Link>}
        </div>}

        <div className="flex items-center gap-3">
          <button
            className="nav-link rounded-sm px-2 py-2 text-[0.68rem]"
            type="button"
            onClick={() => setLocale(locale === "en" ? "ar" : "en")}
            aria-label={locale === "en" ? "التبديل إلى العربية" : "التبديل إلى الإنجليزية"}
          >
            {locale === "en" ? "AR" : "EN"}
          </button>
          {!minimal && (isAuthenticated ? (
            <form action="/auth/signout" method="post">
              <button className="gold-outline rounded-sm px-5 py-2.5 text-[0.68rem] tracking-[0.16em] uppercase">{t("logout")}</button>
            </form>
          ) : (
            <Link href="/login" className="gold-outline rounded-sm px-5 py-2.5 text-[0.68rem] tracking-[0.2em] uppercase">{t("login")}</Link>
          ))}
          {!minimal && <button
            type="button"
            className="ml-1 rounded-sm p-2 text-[#c9ad82] transition-colors hover:bg-white/5 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? (locale === "ar" ? "إغلاق القائمة" : "Close menu") : (locale === "ar" ? "فتح القائمة" : "Open menu")}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>}
        </div>
      </nav>

      {!minimal && menuOpen && (
        <div className="border-t border-white/[0.06] bg-[#0b0809]/95 px-6 py-5 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-5">
            {links.map((link) => (
              <Link className="nav-link py-1" href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
            {isAdmin && <Link className="nav-link py-1" href="/admin" onClick={() => setMenuOpen(false)}>{t("admin")}</Link>}
            {isAuthenticated && <form action="/auth/signout" method="post"><button className="nav-link py-1">{t("logout")}</button></form>}
            {!isAuthenticated && <Link className="nav-link py-1" href="/login" onClick={() => setMenuOpen(false)}>{t("login")}</Link>}
          </div>
        </div>
      )}
    </header>
  );
}
