"use client";

import Link from "next/link";
import { Menu, Moon, Sun, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocale } from "./locale-provider";
import { useTheme } from "./theme-provider";

export function SiteHeader({ minimal = false }: { minimal?: boolean }) {
  const { locale, setLocale, t } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [profile, setProfile] = useState<{ displayName: string | null; username: string | null; avatarUrl: string | null }>({ displayName: null, username: null, avatarUrl: null });

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((response) => response.ok ? response.json() as Promise<{ isAdmin?: boolean; isAuthenticated?: boolean; displayName?: string | null; username?: string | null; avatarUrl?: string | null }> : { isAdmin: false, isAuthenticated: false })
      .then((result) => {
        if (active) {
          setIsAdmin(result.isAdmin === true);
          setIsAuthenticated(result.isAuthenticated === true);
          setProfile({ displayName: result.displayName ?? null, username: result.username ?? null, avatarUrl: result.avatarUrl ?? null });
        }
      })
      .catch(() => {
        if (active) {
          setIsAdmin(false);
          setIsAuthenticated(false);
          setProfile({ displayName: null, username: null, avatarUrl: null });
        }
      });

    return () => { active = false; };
  }, []);

  const links = [
    { href: "/", label: t("home") },
    { href: "/shop", label: t("shop") },
    { href: "/about", label: t("about") },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#0b0d0c]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-6 md:px-12" aria-label="Main navigation">
        <Link href="/" aria-label="Flower home" className="brand-link font-serif text-[1.7rem] tracking-[0.12em] text-[#c9b88e]">
          Flower<span className="text-[#c9b88e]">.</span>
        </Link>

        {!minimal && <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => <Link className="nav-link" href={link.href} key={link.href}>{link.label}</Link>)}
          {isAdmin && <Link className="nav-link" href="/admin">{t("admin")}</Link>}
        </div>}

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle rounded-full p-2 transition-colors"
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            title={theme === "light" ? "Dark theme" : "Light theme"}
          >
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <button
            className="nav-link rounded-sm px-2 py-2 text-[0.68rem]"
            type="button"
            onClick={() => setLocale(locale === "en" ? "ar" : "en")}
            aria-label={locale === "en" ? "Switch to Arabic" : "Switch to English"}
          >
            {locale === "en" ? "AR" : "EN"}
          </button>
          {!minimal && (isAuthenticated ? (
            <Link
              href="/profile"
              className="profile-avatar"
              aria-label={t("profile")}
              title={profile.displayName ?? t("profile")}
            >
              {profile.avatarUrl ? (
                <img src={profile.avatarUrl} alt="" referrerPolicy="no-referrer" />
              ) : (
                <UserRound size={19} aria-hidden="true" />
              )}
            </Link>
          ) : (
            <Link href="/login" className="gold-outline rounded-sm px-5 py-2.5 text-[0.68rem] tracking-[0.2em] uppercase">{t("login")}</Link>
          ))}
          {!minimal && <button
            type="button"
            className="ml-1 rounded-sm p-2 text-[#c9b88e] transition-colors hover:bg-white/5 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>}
        </div>
      </nav>

      {!minimal && menuOpen && (
        <div className="border-t border-white/[0.06] bg-[#101211]/95 px-6 py-5 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-5">
            {links.map((link) => (
              <Link className="nav-link py-1" href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
            {isAdmin && <Link className="nav-link py-1" href="/admin" onClick={() => setMenuOpen(false)}>{t("admin")}</Link>}
            {isAuthenticated && <Link className="nav-link py-1" href="/profile" onClick={() => setMenuOpen(false)}>{t("profile")}</Link>}
            {!isAuthenticated && <Link className="nav-link py-1" href="/login" onClick={() => setMenuOpen(false)}>{t("login")}</Link>}
          </div>
        </div>
      )}
    </header>
  );
}
