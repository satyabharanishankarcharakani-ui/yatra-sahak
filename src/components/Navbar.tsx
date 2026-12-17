"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Compass,
  Camera,
  MapPin,
  Mic,
  User as UserIcon,
  Sun,
  Moon,
  Globe,
  Accessibility,
  LogIn,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { useApp } from "@/context/AppContext";
import { SUPPORTED_LANGUAGES, LanguageCode } from "@/i18n/translations";

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, lang, setLang, t, easyMode, toggleEasyMode, user } = useApp();

  const navItems = [
    { href: "/", label: t.navHome, icon: Home },
    { href: "/explore", label: t.navExplore, icon: Compass },
    { href: "/temple-lens", label: t.navTempleLens, icon: Camera },
    { href: "/map", label: t.navMap, icon: MapPin },
    { href: "/assistant", label: t.navAssistant, icon: Mic },
  ];

  return (
    <>
      {/* Top Glass Header */}
      <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
        <div className="max-w-7xl mx-auto glass-strong rounded-2xl px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2">
          <Link href="/" className="shrink-0">
            <Logo size="sm" showSubtitle={true} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 shrink-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition ${
                    active
                      ? "saffron-btn text-white"
                      : "text-secondary-adaptive hover:bg-amber-500/10 hover:text-amber-500"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Controls: Language, Easy Voice Mode, Theme, Auth */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Language Switcher */}
            <div className="relative flex items-center glass-pill rounded-xl px-2 py-1.5">
              <Globe className="w-3.5 h-3.5 text-amber-500 mr-1 shrink-0" />
              <select
                aria-label="Select Language"
                value={lang}
                onChange={(e) => setLang(e.target.value as LanguageCode)}
                className="bg-transparent text-xs sm:text-sm font-semibold text-primary-adaptive outline-none cursor-pointer pr-1"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="bg-slate-900 text-white">
                    {l.nativeName}
                  </option>
                ))}
              </select>
            </div>

            {/* Easy Voice Mode Toggle */}
            <button
              type="button"
              onClick={toggleEasyMode}
              title={t.easyModeDesc}
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                easyMode
                  ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30"
                  : "glass-pill text-secondary-adaptive hover:text-amber-500"
              }`}
            >
              <Accessibility className="w-4 h-4 shrink-0" />
              <span className="hidden 2xl:inline">{t.easyMode}</span>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? t.lightMode : t.darkMode}
              title={theme === "dark" ? t.lightMode : t.darkMode}
              className="p-2 rounded-xl glass-pill text-amber-500 hover:scale-105 transition cursor-pointer shrink-0"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Auth / Profile */}
            {user ? (
              <Link
                href="/profile"
                className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-xl glass-pill hover:border-amber-400/60 transition whitespace-nowrap"
              >
                {user.photoURL ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.photoURL}
                    alt={user.displayName || "Pilgrim"}
                    className="w-7 h-7 rounded-lg object-cover border border-amber-400/50"
                  />
                ) : (
                  <span className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">
                    {(user.displayName || user.email || "Y")[0].toUpperCase()}
                  </span>
                )}
                <span className="hidden md:inline text-xs font-semibold text-primary-adaptive max-w-[96px] truncate">
                  {user.displayName || t.navProfile}
                </span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl saffron-btn text-xs sm:text-sm font-bold whitespace-nowrap"
              >
                <LogIn className="w-4 h-4 shrink-0" />
                <span>{t.navLogin}</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Floating Glass Bottom Navigation Bar (inspired by mockup) */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-3 left-3 right-3 z-40 glass-strong rounded-2xl px-2 py-2 flex items-center justify-around shadow-2xl"
      >
        {[
          { href: "/", label: t.navHome, icon: Home },
          { href: "/explore", label: t.navExplore, icon: Compass },
          { href: "/temple-lens", label: t.navTempleLens, icon: Camera },
          { href: "/map", label: t.navMap, icon: MapPin },
          { href: user ? "/profile" : "/login", label: user ? t.navProfile : t.navLogin, icon: UserIcon },
        ].map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 px-2.5 py-1.5 rounded-xl min-w-[56px] transition ${
                active ? "bg-amber-500/20 text-amber-500 font-bold" : "text-muted-adaptive"
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? "text-amber-500" : ""}`} />
              <span className="text-[10px] leading-none truncate max-w-[64px]">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
