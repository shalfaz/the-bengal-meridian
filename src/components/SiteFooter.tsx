"use client";

import React from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/categories";
import { useLanguage } from "@/components/LanguageProvider";

export function SiteFooter() {
  const { lang, t } = useLanguage();

  return (
    <footer className="bg-[#0B192C] text-white mt-16 border-t-4 border-[#C59B27]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12">
        {/* Top Footer Masthead */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/15">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#C59B27] font-semibold">
              {t("ELITEBANGA GROUP • DIGITAL & BROADCAST", "এলিটবঙ্গ গ্রুপ • ডিজিটাল ও ব্রডকাস্ট")}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1">
              {lang === "bn" ? "দ্য বেঙ্গল মেরিডিয়ান" : "THE BENGAL MERIDIAN"}
            </h2>
            <p className="text-xs uppercase tracking-[0.22em] text-white/60 mt-1.5">
              {t("TRUTH. PERSPECTIVE. PROGRESS.", "সত্য। দৃষ্টিভঙ্গি। প্রগতি।")}
            </p>
          </div>
          <p className="text-xs text-white/70 max-w-md leading-relaxed">
            {t(
              "An independent, international-standard digital newsroom and broadcast network headquartered in Dhaka, delivering authoritative reporting on Bangladesh, South Asia, and global affairs.",
              "ঢাকাভিত্তিক একটি স্বাধীন, আন্তর্জাতিক মানের ডিজিটাল নিউজরুম ও ব্রডকাস্ট নেটওয়ার্ক—বাংলাদেশ, দক্ষিণ এশিয়া এবং বিশ্ব সংবাদের নির্ভরযোগ্য উৎস।"
            )}
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-10 border-b border-white/15 text-xs">
          <div>
            <h3 className="font-bold uppercase tracking-[0.16em] text-[#C59B27] mb-3.5">
              {t("News Sections", "সংবাদ বিভাগ")}
            </h3>
            <ul className="space-y-2 text-white/80">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {lang === "bn" ? cat.nameBn : cat.nameEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold uppercase tracking-[0.16em] text-[#C59B27] mb-3.5">
              {t("More Coverage", "অন্যান্য বিভাগ")}
            </h3>
            <ul className="space-y-2 text-white/80">
              {CATEGORIES.slice(5).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {lang === "bn" ? cat.nameBn : cat.nameEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold uppercase tracking-[0.16em] text-[#C59B27] mb-3.5">
              {t("Newsroom & Standards", "নিউজরুম ও নীতিমালা")}
            </h3>
            <ul className="space-y-2 text-white/80">
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">
                  {t("Editorial CMS Dashboard", "এডিটোরিয়াল সিএমএস")}
                </Link>
              </li>
              <li>
                <Link href="/category/opinion" className="hover:text-white transition-colors">
                  {t("Editorial Charter", "সম্পাদকীয় সনদ")}
                </Link>
              </li>
              <li>
                <Link href="/category/video" className="hover:text-white transition-colors">
                  {t("Meridian Broadcast", "মেরিডিয়ান ব্রডকাস্ট")}
                </Link>
              </li>
              <li>
                <span className="text-white/60">
                  {t("Corrections & Ethics Desk", "সংশোধনী ও নৈতিকতা ডেস্ক")}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold uppercase tracking-[0.16em] text-[#C59B27] mb-3.5">
              {t("Dhaka Headquarters", "ঢাকা প্রধান কার্যালয়")}
            </h3>
            <p className="text-white/75 leading-relaxed">
              {t(
                "Meridian Media Tower, 42 Gulshan Avenue, Dhaka 1212, Bangladesh",
                "মেরিডিয়ান মিডিয়া টাওয়ার, ৪২ গুলশান অ্যাভিনিউ, ঢাকা ১২১২, বাংলাদেশ"
              )}
            </p>
            <p className="text-white/65 mt-2">newsdesk@tbmeridian.com</p>
            <p className="text-white/65 mt-0.5">tbmeridian.com</p>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/55">
          <p>
            © {new Date().getFullYear()} The Bengal Meridian ·{" "}
            {t("A publication of Elitebanga Group. All rights reserved.", "এলিটবঙ্গ গ্রুপের একটি প্রকাশনা। সর্বস্বত্ব সংরক্ষিত।")}
          </p>
          <p>
            {t(
              "Dhaka • Chattogram • Sylhet • London • Singapore",
              "ঢাকা • চট্টগ্রাম • সিলেট • লন্ডন • সিঙ্গাপুর"
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
