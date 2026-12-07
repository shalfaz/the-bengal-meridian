"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/data/categories";
import { useLanguage } from "@/components/LanguageProvider";

export function SiteFooter() {
  const { lang, t } = useLanguage();

  return (
    <footer className="bg-[#081D3A] text-white mt-12 border-t-4 border-[#C59B27]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-8 pb-5">
        {/* Top Footer Masthead */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/15">
          <div>
            <Link href="/" className="inline-block" aria-label="The Bengal Meridian">
              <Image
                src="/logo/tbm_logo.jpg"
                alt="The Bengal Meridian"
                width={260}
                height={158}
                className="h-14 sm:h-[72px] w-auto object-contain mix-blend-lighten"
              />
            </Link>
            <p className="text-xs uppercase tracking-[0.22em] text-white/90 font-medium mt-2">
              {t("TRUTH. PERSPECTIVE. PROGRESS.", "সত্য। দৃষ্টিভঙ্গি। প্রগতি।")}
            </p>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#C59B27] font-semibold mt-1">
              {t("ELITEBANGA GROUP • DIGITAL & BROADCAST", "এলিটবঙ্গ গ্রুপ • ডিজিটাল ও ব্রডকাস্ট")}
            </p>
          </div>
          <p className="text-base text-white/80 max-w-xl leading-relaxed">
            {t(
              "An independent, international-standard digital newsroom and broadcast network headquartered in Dhaka, delivering authoritative reporting on Bangladesh, South Asia, and global affairs.",
              "ঢাকাভিত্তিক একটি স্বাধীন, আন্তর্জাতিক মানের ডিজিটাল নিউজরুম ও ব্রডকাস্ট নেটওয়ার্ক—বাংলাদেশ, দক্ষিণ এশিয়া এবং বিশ্ব সংবাদের নির্ভরযোগ্য উৎস।"
            )}
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 my-6 pb-6 border-b border-white/15 text-xs">
          <div>
            <h3 className="font-bold uppercase tracking-[0.16em] text-[#C59B27] mb-2.5">
              {t("News Sections", "সংবাদ বিভাগ")}
            </h3>
            <ul className="space-y-1.5 text-white/80">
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
            <h3 className="font-bold uppercase tracking-[0.16em] text-[#C59B27] mb-2.5">
              {t("More Coverage", "অন্যান্য বিভাগ")}
            </h3>
            <ul className="space-y-1.5 text-white/80">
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
            <h3 className="font-bold uppercase tracking-[0.16em] text-[#C59B27] mb-2.5">
              {t("Newsroom & Standards", "নিউজরুম ও নীতিমালা")}
            </h3>
            <ul className="space-y-1.5 text-white/80">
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
            <h3 className="font-bold uppercase tracking-[0.16em] text-[#C59B27] mb-2.5">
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
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/55">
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
