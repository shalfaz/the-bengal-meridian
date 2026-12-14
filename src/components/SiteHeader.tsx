"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Search,
  CloudSun,
  Newspaper,
  Mail,
  X,
  Menu,
  SlidersHorizontal,
  LogIn,
  LogOut,
} from "lucide-react";
import type { Article } from "@/types/news";
import { CATEGORIES } from "@/data/categories";
import { useLanguage } from "@/components/LanguageProvider";
import { SearchModal } from "@/components/SearchModal";
import { UtilityModal } from "@/components/NewsletterModal";

interface SiteHeaderProps {
  articles: Article[];
}

export function SiteHeader({ articles }: SiteHeaderProps) {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [searchOpen, setSearchOpen] = useState(false);
  const [utilityMode, setUtilityMode] = useState<"newsletter" | "epaper" | null>(
    null
  );
  const [tickerVisible, setTickerVisible] = useState(true);
  const [tickerIndex, setTickerIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [editorSession, setEditorSession] = useState<boolean | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState(false);
  const [clockText, setClockText] = useState({
    dhakaDate: "Monday, Dec 7, 2026",
    dhakaTime: "10:05 BST",
    gmtTime: "04:05 GMT",
  });

  const breakingArticles = articles.filter((a) => a.isBreaking);
  const tickerList = breakingArticles.length > 0 ? breakingArticles : articles.slice(0, 3);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/session", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to check newsroom session.");
        const result = await response.json();
        if (active) setEditorSession(result.authenticated === true);
      })
      .catch(() => {
        if (active) setEditorSession(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleNewsroomLogout = async () => {
    setLoggingOut(true);
    setLogoutError(false);
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) throw new Error("Unable to log out of the newsroom.");
      window.location.reload();
    } catch {
      setLogoutError(true);
    } finally {
      setLoggingOut(false);
    }
  };

  // Live Dhaka & GMT clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const dhakaDate = new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "Asia/Dhaka",
      }).format(now);
      const dhakaTime = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Dhaka",
      }).format(now);
      const gmtTime = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "UTC",
      }).format(now);
      setClockText({
        dhakaDate,
        dhakaTime: `${dhakaTime} BST`,
        gmtTime: `${gmtTime} GMT`,
      });
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, [lang]);

  // Rotate breaking news ticker
  useEffect(() => {
    if (tickerList.length <= 1) return;
    const id = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % tickerList.length);
    }, 5500);
    return () => clearInterval(id);
  }, [tickerList.length]);

  // Cmd+K / Ctrl+K shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Show compact brand mark in sticky nav once the masthead scrolls away
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 110);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentTicker = tickerList[tickerIndex % tickerList.length];

  return (
    <>
      {/* Sticky Top Utility Bar (Slim, 36px) */}
      <div className="sticky top-0 z-50 h-9 bg-[#0B192C] text-white border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between text-[11px] tracking-wide">
            <div className="flex items-center gap-3 overflow-hidden">
              <span className="font-medium text-white/95 whitespace-nowrap">
                {clockText.dhakaDate}
              </span>
              <span className="hidden md:inline text-white/30">|</span>
              <span className="hidden md:inline text-white/75 whitespace-nowrap tabular-nums">
                {t("Dhaka", "ঢাকা")} {clockText.dhakaTime} · {clockText.gmtTime}
              </span>
              <span className="hidden sm:inline text-white/30">|</span>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-white/90 whitespace-nowrap">
                <CloudSun className="w-3.5 h-3.5 text-[#C59B27]" />
                {t("Dhaka 26°C", "ঢাকা ২৬°সে")}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setUtilityMode("epaper")}
                className="inline-flex items-center gap-1 px-2 py-0.5 border border-[#C59B27]/60 text-[#C59B27] hover:bg-[#C59B27] hover:text-[#0B192C] transition-colors font-semibold uppercase tracking-wider text-[10px]"
              >
                <Newspaper className="w-3 h-3" />
                {t("EPAPER", "ই-পেপার")}
              </button>

              <button
                type="button"
                onClick={() => setUtilityMode("newsletter")}
                className="hidden sm:inline-flex items-center gap-1 text-white/85 hover:text-[#C59B27] transition-colors font-medium uppercase tracking-wider text-[10px]"
              >
                <Mail className="w-3 h-3" />
                {t("NEWSLETTER", "নিউজলেটার")}
              </button>

              <Link
                href="/admin"
                className="hidden lg:inline-flex items-center gap-1 text-white/75 hover:text-white transition-colors uppercase tracking-wider text-[10px]"
              >
                <SlidersHorizontal className="w-3 h-3 text-[#C59B27]" />
                {t("NEWSROOM", "নিউজরুম")}
              </Link>

              <span className="text-white/25">|</span>

              {/* Functional EN | বাং Language Toggle */}
              <div
                className="inline-flex items-center border border-white/20 overflow-hidden"
                role="group"
                aria-label="Language switch"
              >
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`px-2 py-0.5 text-[10px] font-bold tracking-wider transition-colors ${
                    lang === "en"
                      ? "bg-[#C59B27] text-[#0B192C]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang("bn")}
                  className={`px-2 py-0.5 text-[10px] font-bold transition-colors ${
                    lang === "bn"
                      ? "bg-[#C59B27] text-[#0B192C]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  বাং
                </button>
              </div>

              {editorSession === null ? (
                <span
                  aria-hidden="true"
                  className="inline-flex h-6 w-6 shrink-0"
                />
              ) : editorSession ? (
                <button
                  type="button"
                  title="Logout from Newsroom"
                  aria-label="Logout from Newsroom"
                  disabled={loggingOut}
                  onClick={handleNewsroomLogout}
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-[#C59B27] hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#C59B27] disabled:opacity-60"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              ) : (
                <Link
                  href="/admin/login"
                  title="Newsroom Login"
                  aria-label="Newsroom Login"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-white/75 hover:bg-white/10 hover:text-[#C59B27] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#C59B27]"
                >
                  <LogIn className="h-3.5 w-3.5" />
                </Link>
              )}
              {logoutError && (
                <span role="alert" className="sr-only">
                  Could not log out from the newsroom. Please try again.
                </span>
              )}
            </div>
        </div>
      </div>

      {/* Main Masthead (scrolls away smoothly under the sticky utility bar) */}
      <header className="bg-white text-[#111827]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="grid grid-cols-12 items-center gap-3">
            {/* Left: Mobile Menu / Edition Tag */}
            <div className="col-span-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="lg:hidden p-2 -ml-2 text-[#0B192C] hover:bg-[#F8F9FA]"
                aria-label="Toggle navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="hidden lg:block">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C59B27]">
                  {t("INTERNATIONAL EDITION", "আন্তর্জাতিক সংস্করণ")}
                </p>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  {t("Elitebanga Group • Dhaka", "এলিটবঙ্গ গ্রুপ • ঢাকা")}
                </p>
              </div>
            </div>

            {/* Center: Pure Broadsheet Serif Masthead Lockup */}
            <div className="col-span-6 text-center">
              <Link href="/" className="inline-block group">
                <h1 className="font-editorial text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0B192C] leading-none">
                  {lang === "bn"
                    ? "দ্য বেঙ্গল মেরিডিয়ান"
                    : "THE BENGAL MERIDIAN"}
                </h1>
                <div className="flex items-center justify-center gap-2.5 mt-2">
                  <span className="hidden sm:block h-[1px] w-8 bg-[#C59B27]" />
                  <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[#6B7280] group-hover:text-[#0B192C] transition-colors">
                    {t(
                      "TRUTH. PERSPECTIVE. PROGRESS.",
                      "সত্য। দৃষ্টিভঙ্গি। প্রগতি।"
                    )}
                  </p>
                  <span className="hidden sm:block h-[1px] w-8 bg-[#C59B27]" />
                </div>
              </Link>
            </div>

            {/* Right: Search Trigger */}
            <div className="col-span-3 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#E5E7EB] hover:border-[#0B192C] text-xs text-[#374151] hover:text-[#0B192C] bg-[#F8F9FA] transition-colors"
              >
                <Search className="w-3.5 h-3.5 text-[#0B192C]" />
                <span className="hidden sm:inline font-medium">
                  {t("Search", "অনুসন্ধান")}
                </span>
                <kbd className="hidden md:inline-block text-[10px] px-1.5 py-0.5 bg-white border border-[#E5E7EB] text-[#6B7280] font-sans">
                  ⌘K
                </kbd>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sticky Category Navigation Bar (docks directly beneath the 36px utility bar) */}
      <nav
        className="sticky top-9 z-40 bg-white/95 backdrop-blur-sm border-y border-[#E5E7EB]"
        aria-label="Primary sections"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 flex items-center gap-3">
          {/* Compact Brand Emblem: always visible on mobile, and visible on desktop when scrolled past masthead */}
          <Link
            href="/"
            aria-label="The Bengal Meridian"
            className={`shrink-0 overflow-hidden transition-all duration-300 flex items-center max-w-[110px] opacity-100 mr-1 ${
              isScrolled
                ? "lg:max-w-[110px] lg:opacity-100 lg:mr-1"
                : "lg:max-w-0 lg:opacity-0 lg:mr-0 lg:pointer-events-none"
            }`}
          >
            <span className="inline-flex items-center bg-[#0B192C] px-1.5 py-0.5 rounded-xs border border-[#C59B27]/60">
              <Image
                src="/logo/tbm_logo.jpg"
                alt="The Bengal Meridian"
                width={100}
                height={60}
                className="h-6 w-auto object-contain"
              />
            </span>
          </Link>

          <ul className="flex-1 flex items-center lg:justify-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar h-11">
            <li>
              <Link
                href="/"
                className={`inline-flex items-center h-11 px-2.5 text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap border-b-2 transition-colors ${
                  pathname === "/"
                    ? "border-[#C59B27] text-[#0B192C]"
                    : "border-transparent text-[#374151] hover:text-[#0B192C]"
                }`}
              >
                {t("Home", "প্রচ্ছদ")}
              </Link>
            </li>
            {CATEGORIES.map((cat) => {
              const active = pathname === `/category/${cat.slug}`;
              return (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className={`inline-flex items-center h-11 px-2.5 text-xs font-semibold uppercase tracking-[0.08em] whitespace-nowrap border-b-2 transition-colors ${
                      active
                        ? "border-[#C59B27] text-[#0B192C]"
                        : "border-transparent text-[#374151] hover:text-[#0B192C]"
                    }`}
                  >
                    {lang === "bn" ? cat.nameBn : cat.nameEn}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E5E7EB] bg-white px-4 py-4 space-y-2">
            <div className="flex items-center justify-between pb-2 border-b border-[#E5E7EB]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0B192C]">
                {t("Sections & Editions", "বিভাগসমূহ")}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 text-[#6B7280]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-2.5 py-2 text-sm font-medium text-[#111827] hover:bg-[#F8F9FA]"
              >
                {t("Home", "প্রচ্ছদ")}
              </Link>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-2.5 py-2 text-sm font-medium text-[#111827] hover:bg-[#F8F9FA]"
                >
                  {lang === "bn" ? cat.nameBn : cat.nameEn}
                </Link>
              ))}
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="px-2.5 py-2 text-sm font-semibold text-[#C59B27] hover:bg-[#F8F9FA]"
              >
                {t("Newsroom CMS", "নিউজরুম সিএমএস")}
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Breaking News Ticker */}
      {tickerVisible && currentTicker && (
        <div className="bg-[#F8F9FA] border-b border-[#E5E7EB]">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#DC2626] text-white text-[10px] font-bold uppercase tracking-[0.14em] shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-white live-dot" />
                {t("LIVE • BREAKING", "লাইভ • ব্রেকিং")}
              </span>
              <Link
                href={`/news/${currentTicker.slug}`}
                className="text-xs sm:text-sm font-medium text-[#111827] hover:text-[#0B192C] hover:underline truncate"
              >
                {lang === "bn" ? currentTicker.titleBn : currentTicker.title}
              </Link>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {tickerList.length > 1 && (
                <div className="hidden sm:flex items-center gap-1">
                  {tickerList.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTickerIndex(idx)}
                      aria-label={`Breaking story ${idx + 1}`}
                      className={`h-1.5 transition-all ${
                        idx === tickerIndex % tickerList.length
                          ? "w-4 bg-[#0B192C]"
                          : "w-1.5 bg-[#E5E7EB] hover:bg-[#6B7280]"
                      }`}
                    />
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={() => setTickerVisible(false)}
                className="p-1 text-[#6B7280] hover:text-[#111827]"
                aria-label="Dismiss breaking news ticker"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        articles={articles}
      />
      <UtilityModal mode={utilityMode} onClose={() => setUtilityMode(null)} />
    </>
  );
}
