"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X, ArrowRight, Clock } from "lucide-react";
import type { Article, CategorySlug } from "@/types/news";
import { CATEGORIES, CATEGORY_MAP } from "@/data/categories";
import { useLanguage } from "@/components/LanguageProvider";
import { formatRelativeTime } from "@/lib/format";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  articles: Article[];
}

export function SearchModal({ open, onClose, articles }: SearchModalProps) {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">("all");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
      const handleKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKey);
      return () => window.removeEventListener("keydown", handleKey);
    }
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles
      .filter((a) => {
        if (selectedCategory !== "all" && a.category !== selectedCategory) {
          return false;
        }
        if (!q) return true;
        return (
          a.title.toLowerCase().includes(q) ||
          a.titleBn.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.author.name.toLowerCase().includes(q) ||
          a.author.nameBn.toLowerCase().includes(q) ||
          a.tags.some((tag) => tag.toLowerCase().includes(q))
        );
      })
      .slice(0, 8);
  }, [articles, query, selectedCategory]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-[#0B192C]/60 backdrop-blur-[2px] px-4 pt-16 sm:pt-24"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search The Bengal Meridian"
    >
      <div
        className="w-full max-w-2xl bg-white border border-[#E5E7EB] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E5E7EB]">
          <Search className="w-5 h-5 text-[#6B7280] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(
              "Search headlines, topics, reporters, or keywords...",
              "শিরোনাম, বিষয়, প্রতিবেদক বা কীওয়ার্ড খুঁজুন..."
            )}
            className="w-full text-base text-[#111827] placeholder-[#6B7280] focus:outline-none bg-transparent"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs text-[#6B7280] hover:text-[#111827] px-2 py-1"
            >
              {t("Clear", "মুছুন")}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#6B7280] hover:text-[#111827] border border-[#E5E7EB]"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 px-5 py-2.5 bg-[#F8F9FA] border-b border-[#E5E7EB] overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              selectedCategory === "all"
                ? "bg-[#0B192C] text-white"
                : "text-[#374151] hover:bg-[#E5E7EB]/60"
            }`}
          >
            {t("All Sections", "সব বিভাগ")}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat.slug
                  ? "bg-[#0B192C] text-white"
                  : "text-[#374151] hover:bg-[#E5E7EB]/60"
              }`}
            >
              {lang === "bn" ? cat.nameBn : cat.nameEn}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#E5E7EB]">
          {results.length === 0 ? (
            <div className="py-12 px-6 text-center">
              <p className="font-editorial text-lg text-[#111827]">
                {t("No matching articles found.", "কোনো মিল পাওয়া যায়নি।")}
              </p>
              <p className="text-sm text-[#6B7280] mt-1">
                {t(
                  "Try searching for Metro Rail, Bangladesh Bank, Sundarbans, AI, or Cricket.",
                  "মেট্রোরেল, বাংলাদেশ ব্যাংক, সুন্দরবন, এআই বা ক্রিকেট লিখে খুঁজুন।"
                )}
              </p>
            </div>
          ) : (
            results.map((article) => {
              const cat = CATEGORY_MAP[article.category];
              return (
                <Link
                  key={article.id}
                  href={`/news/${article.slug}`}
                  onClick={onClose}
                  className="flex items-start gap-4 px-5 py-3.5 hover:bg-[#F8F9FA] transition-colors group"
                >
                  <div className="relative w-20 h-14 shrink-0 bg-[#F8F9FA] overflow-hidden">
                    <Image
                      src={article.imageUrl}
                      alt={lang === "bn" ? article.titleBn : article.title}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider">
                      <span className="font-semibold text-[#C59B27]">
                        {lang === "bn" ? cat.nameBn : cat.nameEn}
                      </span>
                      <span className="text-[#E5E7EB]">|</span>
                      <span className="text-[#6B7280] inline-flex items-center gap-1 normal-case">
                        <Clock className="w-3 h-3" />
                        {formatRelativeTime(article.publishedAt, lang)}
                      </span>
                    </div>
                    <h4 className="font-editorial text-sm sm:text-base font-semibold text-[#111827] group-hover:text-[#0B192C] line-clamp-2 mt-0.5 leading-snug">
                      {lang === "bn" ? article.titleBn : article.title}
                    </h4>
                    <p className="text-xs text-[#6B7280] mt-1">
                      {lang === "bn" ? article.author.nameBn : article.author.name}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6B7280] group-hover:text-[#C59B27] shrink-0 mt-3" />
                </Link>
              );
            })
          )}
        </div>

        <div className="px-5 py-2.5 bg-[#F8F9FA] border-t border-[#E5E7EB] flex items-center justify-between text-[11px] text-[#6B7280]">
          <span>
            {t(
              `Showing ${results.length} of ${articles.length} published reports`,
              `মোট ${articles.length}টি প্রতিবেদনের মধ্যে ${results.length}টি প্রদর্শিত`
            )}
          </span>
          <span className="hidden sm:inline">ESC {t("to close", "বন্ধ করতে")}</span>
        </div>
      </div>
    </div>
  );
}
