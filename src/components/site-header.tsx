"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, House, Info, LayoutDashboard, LogIn, LogOut, Menu, Moon, ShoppingBag, Sun, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { DiscordAvatar } from "./discord-avatar";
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

  const pathname = usePathname();
  const hints = locale === "ar"
    ? { home: "الواجهة الرئيسية", shop: "التصنيفات والرتب", about: "تعرّف على مجتمعنا", admin: "إدارة المتجر", menu: "القائمة", close: "إغلاق القائمة", signOut: "تسجيل الخروج", signIn: "الدخول بحساب Discord", theme: "تبديل المظهر" }
    : { home: "Start here", shop: "Categories and ranks", about: "Get to know us", admin: "Manage the store", menu: "Open menu", close: "Close menu", signOut: "Sign out", signIn: "Continue with Discord", theme: "Switch theme" };

  const links = [
    { href: "/", label: t("home"), hint: hints.home, Icon: House },
    { href: "/shop", label: t("shop"), hint: hints.shop, Icon: ShoppingBag },
    { href: "/about", label: t("about"), hint: hints.about, Icon: Info },
    ...(isAdmin ? [{ href: "/admin", label: t("admin"), hint: hints.admin, Icon: LayoutDashboard }] : []),
  ];
  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const Chevron = locale === "ar" ? ChevronLeft : ChevronRight;
  const close = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header className="site-header">
        <nav className="flex h-[60px] items-center justify-between gap-2 ps-5 pe-2.5 md:ps-7" aria-label="Main navigation">
          <Link href="/" dir="ltr" aria-label="Flower home" className="brand-link font-serif text-[1.5rem] tracking-[0.08em] text-[#c9b88e]">
            Flower<span className="text-[#c9b88e]">.</span>
          </Link>

          {!minimal && <div className="hidden items-center gap-1 md:flex">
            {links.map((link) => <Link className="header-link" href={link.href} key={link.href} aria-current={isCurrent(link.href) ? "page" : undefined}>{link.label}</Link>)}
          </div>}

          <div className="flex items-center gap-1.5">
            <button type="button" onClick={toggleTheme} className="theme-toggle grid h-9 w-9 place-items-center rounded-full" aria-label={hints.theme} title={hints.theme}>
              {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <button className="nav-link h-9 rounded-full px-2 text-[0.68rem]" type="button" onClick={() => setLocale(locale === "en" ? "ar" : "en")} aria-label={locale === "en" ? "التبديل إلى العربية" : "Switch to English"}>
              {locale === "en" ? "AR" : "EN"}
            </button>
            {!minimal && (isAuthenticated ? (
              <Link href="/profile" className="profile-avatar" aria-label={t("profile")} title={profile.displayName ?? t("profile")}>
                <DiscordAvatar src={profile.avatarUrl} alt="" size={19} />
              </Link>
            ) : (
              <Link href="/login" className="gold-outline whitespace-nowrap rounded-full px-3.5 py-2 text-[0.7rem]">{t("login")}</Link>
            ))}
            {!minimal && <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full text-[#c9b88e] md:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? hints.close : hints.menu}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>}
          </div>
        </nav>
      </header>

      {!minimal && menuOpen && (
        <div className="md:hidden">
          <div className="menu-scrim" onClick={close} aria-hidden="true" />
          <div className="menu-panel">
            {isAuthenticated && (
              <Link className="menu-item" href="/profile" onClick={close} aria-current={isCurrent("/profile") ? "page" : undefined}>
                <span className="menu-icon"><DiscordAvatar src={profile.avatarUrl} alt="" size={20} /></span>
                <span className="menu-text">
                  <strong><bdi>{profile.displayName}</bdi></strong>
                  <small><bdi dir="ltr">@{profile.username}</bdi></small>
                </span>
                <Chevron className="menu-chevron" size={17} />
              </Link>
            )}
            {isAuthenticated && <div className="menu-divider" />}
            {links.map(({ href, label, hint, Icon }) => (
              <Link className="menu-item" href={href} key={href} onClick={close} aria-current={isCurrent(href) ? "page" : undefined}>
                <span className="menu-icon"><Icon size={19} /></span>
                <span className="menu-text"><strong>{label}</strong><small>{hint}</small></span>
                <Chevron className="menu-chevron" size={17} />
              </Link>
            ))}
            <div className="menu-divider" />
            {isAuthenticated ? (
              <form action="/auth/signout" method="post">
                <button className="menu-item" type="submit">
                  <span className="menu-icon"><LogOut size={19} /></span>
                  <span className="menu-text"><strong>{hints.signOut}</strong></span>
                </button>
              </form>
            ) : (
              <Link className="btn-primary w-full py-3.5 text-sm" href="/login" onClick={close}><LogIn size={17} />{hints.signIn}</Link>
            )}
          </div>
        </div>
      )}
    </>
  );
}
