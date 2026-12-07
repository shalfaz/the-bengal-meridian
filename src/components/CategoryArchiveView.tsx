"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, ChevronRight } from "lucide-react";
import type { Article, CategoryMeta } from "@/types/news";
import { useLanguage } from "@/components/LanguageProvider";
import { formatRelativeTime, toBanglaDigits } from "@/lib/format";

interface CategoryArchiveViewProps {
  category: CategoryMeta;
  articles: Article[];
}

const PAGE_SIZE = 6;

export function CategoryArchiveView({
  category,
  articles,
}: CategoryArchiveViewProps) {
  const { lang, t } = useLanguage();
  const [page, setPage] = useState(1);

  const lead = articles[0];
  const rest = articles.slice(1);
  const totalPages = Math.max(1, Math.ceil(rest.length / PAGE_SIZE));
  const paginated = rest.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="bg-white">
      {/* Section Header */}
      <section className="bg-[#F8F9FA] border-b border-[#E5E7EB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center gap-1.5 text-xs text-[#6B7280] mb-3">
            <Link href="/" className="hover:text-[#0B192C]">
              {t("Home", "প্রচ্ছদ")}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#C59B27] font-semibold uppercase tracking-wider">
              {lang === "bn" ? category.nameBn : category.nameEn}
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0B192C] tracking-tight">
                {lang === "bn" ? category.nameBn : category.nameEn}
              </h1>
              <p className="text-sm sm:text-base text-[#374151] mt-2 max-w-2xl">
                {lang === "bn"
                  ? category.descriptionBn
                  : category.descriptionEn}
              </p>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
              {lang === "bn"
                ? `${toBanglaDigits(articles.length)}টি প্রতিবেদন`
                : `${articles.length} Published Reports`}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-10">
        {articles.length === 0 ? (
          <div className="py-16 text-center border border-[#E5E7EB] bg-[#F8F9FA]">
            <h2 className="font-editorial text-2xl font-bold text-[#0B192C]">
              {t(
                "No dispatches published in this section yet.",
                "এই বিভাগে এখনো কোনো সংবাদ প্রকাশিত হয়নি।"
              )}
            </h2>
            <Link
              href="/"
              className="inline-block mt-4 px-5 py-2 bg-[#0B192C] text-white text-xs font-semibold uppercase tracking-wider"
            >
              {t("Back to Front Page", "প্রচ্ছদে ফিরুন")}
            </Link>
          </div>
        ) : (
          <>
            {/* Section Lead Story */}
            {lead && (
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-7 pb-10 border-b border-[#E5E7EB] group">
                <Link
                  href={`/news/${lead.slug}`}
                  className="lg:col-span-7 relative aspect-video overflow-hidden bg-[#F8F9FA]"
                >
                  <Image
                    src={lead.imageUrl}
                    alt={lang === "bn" ? lead.titleBn : lead.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </Link>
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C59B27]">
                    {t("Section Lead", "বিভাগের প্রধান সংবাদ")}
                  </span>
                  <Link href={`/news/${lead.slug}`} className="mt-2">
                    <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111827] group-hover:text-[#0B192C] leading-tight">
                      {lang === "bn" ? lead.titleBn : lead.title}
                    </h2>
                  </Link>
                  <p className="text-sm sm:text-base text-[#374151] mt-3 leading-relaxed">
                    {lang === "bn" ? lead.excerptBn : lead.excerpt}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center gap-3 text-xs text-[#6B7280]">
                    <span className="font-semibold text-[#111827]">
                      {lang === "bn" ? lead.author.nameBn : lead.author.name}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {formatRelativeTime(lead.publishedAt, lang)}
                    </span>
                  </div>
                </div>
              </article>
            )}

            {/* Archive Feed */}
            {paginated.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-10">
                {paginated.map((story) => (
                  <article
                    key={story.id}
                    className="group flex flex-col border-b border-[#E5E7EB] pb-6"
                  >
                    <Link
                      href={`/news/${story.slug}`}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8F9FA]"
                    >
                      <Image
                        src={story.imageUrl}
                        alt={lang === "bn" ? story.titleBn : story.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                    <div className="mt-3.5 flex-1 flex flex-col">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#C59B27]">
                        {story.tags[0] ??
                          (lang === "bn" ? category.nameBn : category.nameEn)}
                      </span>
                      <Link href={`/news/${story.slug}`} className="mt-1">
                        <h3 className="font-editorial text-xl font-bold text-[#111827] group-hover:text-[#0B192C] leading-snug">
                          {lang === "bn" ? story.titleBn : story.title}
                        </h3>
                      </Link>
                      <p className="text-sm text-[#374151] mt-2 line-clamp-3 flex-1">
                        {lang === "bn" ? story.excerptBn : story.excerpt}
                      </p>
                      <p className="text-xs text-[#6B7280] mt-3">
                        {lang === "bn" ? story.author.nameBn : story.author.name} ·{" "}
                        {formatRelativeTime(story.publishedAt, lang)}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setPage(num)}
                      className={`w-9 h-9 text-xs font-bold border transition-colors ${
                        page === num
                          ? "bg-[#0B192C] text-white border-[#0B192C]"
                          : "bg-white text-[#374151] border-[#E5E7EB] hover:border-[#0B192C]"
                      }`}
                    >
                      {lang === "bn" ? toBanglaDigits(num) : num}
                    </button>
                  )
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
