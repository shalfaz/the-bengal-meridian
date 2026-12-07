"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Clock,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Bookmark,
} from "lucide-react";
import type { Article } from "@/types/news";
import { CATEGORY_MAP, MARKET_METRICS } from "@/data/categories";
import { useLanguage } from "@/components/LanguageProvider";
import { formatRelativeTime, toBanglaDigits } from "@/lib/format";
import { VideoBroadcastBar } from "@/components/VideoBroadcastBar";

interface HomeBroadsheetProps {
  articles: Article[];
}

export function HomeBroadsheet({ articles }: HomeBroadsheetProps) {
  const { lang, t } = useLanguage();

  const nonVideo = articles.filter((a) => a.category !== "video");
  const videos = articles.filter((a) => a.category === "video");

  const leadArticle =
    nonVideo.find((a) => a.isFeatured) ?? nonVideo[0];

  const latestDeveloping = nonVideo
    .filter((a) => a.id !== leadArticle?.id && !a.isSpotlight && a.category !== "opinion")
    .slice(0, 5);

  const mostRead = [...nonVideo]
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);

  const relatedToLead = (leadArticle?.relatedSlugs ?? [])
    .map((slug) => articles.find((a) => a.slug === slug))
    .filter((a): a is Article => Boolean(a));

  const fallbackRelated =
    relatedToLead.length > 0
      ? relatedToLead
      : nonVideo.filter((a) => a.id !== leadArticle?.id).slice(0, 3);

  const spotlightArticles = nonVideo.filter((a) => a.isSpotlight).slice(0, 3);
  const businessArticles = nonVideo
    .filter((a) => a.category === "business")
    .slice(0, 5);
  const worldArticles = nonVideo
    .filter((a) => a.category === "world")
    .slice(0, 4);
  const opinionArticles = nonVideo
    .filter((a) => a.category === "opinion")
    .slice(0, 3);
  const techArticles = nonVideo
    .filter((a) => a.category === "tech")
    .slice(0, 3);
  const sportsArticles = nonVideo
    .filter((a) => a.category === "sports")
    .slice(0, 3);

  const catLabel = (slug: Article["category"]) => {
    const meta = CATEGORY_MAP[slug];
    return lang === "bn" ? meta.nameBn : meta.nameEn;
  };

  return (
    <div className="bg-white">
      {/* ================================================================ */}
      {/* 1. ABOVE-THE-FOLD 3-TIER BROADSHEET GRID (12 COLS)               */}
      {/* ================================================================ */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-7 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:divide-x divide-[#E5E7EB]">
          {/* LEFT COLUMN (3 cols): Latest & Developing */}
          <div className="lg:col-span-3 lg:pr-6 order-2 lg:order-1 mt-8 lg:mt-0 border-t lg:border-t-0 border-[#E5E7EB] pt-6 lg:pt-0">
            <div className="flex items-center justify-between pb-2.5 border-b-2 border-[#0B192C]">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B192C]">
                {t("Latest & Developing", "সর্বশেষ সংবাদ")}
              </h2>
              <span className="w-2 h-2 rounded-full bg-[#DC2626] live-dot" />
            </div>

            <div className="divide-y divide-[#E5E7EB]">
              {latestDeveloping.map((story) => (
                <article key={story.id} className="py-4 first:pt-4 last:pb-0 group">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold uppercase tracking-wider text-[#C59B27]">
                      {catLabel(story.category)}
                    </span>
                    <span className="text-[#6B7280] inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3 h-3" />
                      {formatRelativeTime(story.publishedAt, lang)}
                    </span>
                  </div>
                  <Link href={`/news/${story.slug}`} className="block mt-1.5">
                    <h3 className="font-editorial text-[17px] font-bold text-[#111827] group-hover:text-[#0B192C] leading-[1.3]">
                      {lang === "bn" ? story.titleBn : story.title}
                    </h3>
                    <p className="text-xs text-[#6B7280] mt-1.5 line-clamp-2 leading-relaxed">
                      {lang === "bn" ? story.excerptBn : story.excerpt}
                    </p>
                  </Link>
                </article>
              ))}
            </div>
          </div>

          {/* CENTER LEAD STORY (6 cols): Hero Focal Point */}
          {leadArticle && (
            <div className="lg:col-span-6 lg:px-7 order-1 lg:order-2">
              <article>
                <div className="flex items-center gap-2.5 mb-2.5">
                  {leadArticle.isLive && (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#DC2626] text-white text-[10px] font-bold uppercase tracking-[0.16em]">
                      <span className="w-1.5 h-1.5 rounded-full bg-white live-dot" />
                      {t("LIVE", "লাইভ")}
                    </span>
                  )}
                  <Link
                    href={`/category/${leadArticle.category}`}
                    className="text-xs font-bold uppercase tracking-[0.16em] text-[#C59B27] hover:underline"
                  >
                    {catLabel(leadArticle.category)}
                  </Link>
                  <span className="text-[#E5E7EB]">|</span>
                  <span className="text-xs text-[#6B7280]">
                    {formatRelativeTime(leadArticle.publishedAt, lang)}
                  </span>
                </div>

                <Link href={`/news/${leadArticle.slug}`} className="group block">
                  <div className="relative aspect-video w-full overflow-hidden bg-[#F8F9FA]">
                    <Image
                      src={leadArticle.imageUrl}
                      alt={lang === "bn" ? leadArticle.titleBn : leadArticle.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
                    />
                  </div>
                  <p className="text-[11px] text-[#6B7280] mt-1.5 text-right">
                    {leadArticle.imageCredit}
                  </p>

                  <h2 className="font-editorial text-2xl sm:text-3xl xl:text-[38px] font-bold text-[#111827] group-hover:text-[#0B192C] leading-[1.15] tracking-tight mt-2">
                    {lang === "bn" ? leadArticle.titleBn : leadArticle.title}
                  </h2>

                  <p className="text-sm sm:text-[16px] text-[#374151] leading-relaxed mt-3 line-clamp-3">
                    {lang === "bn" ? leadArticle.excerptBn : leadArticle.excerpt}
                  </p>
                </Link>

                {/* Byline & Read Time */}
                <div className="flex flex-wrap items-center gap-3 mt-4 pt-3 border-t border-[#E5E7EB] text-xs text-[#6B7280]">
                  <span className="font-semibold text-[#111827]">
                    {t("By", "প্রতিবেদক:")}{" "}
                    {lang === "bn"
                      ? leadArticle.author.nameBn
                      : leadArticle.author.name}
                  </span>
                  <span>•</span>
                  <span>
                    {lang === "bn"
                      ? `${toBanglaDigits(leadArticle.readTimeMinutes)} মিনিট পাঠ`
                      : `${leadArticle.readTimeMinutes} min read`}
                  </span>
                </div>

                {/* Related Bullet Links */}
                {fallbackRelated.length > 0 && (
                  <div className="mt-4 pt-3.5 border-t border-[#E5E7EB] space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#6B7280]">
                      {t("Related Coverage", "সম্পর্কিত প্রতিবেদন")}
                    </p>
                    <ul className="space-y-1.5">
                      {fallbackRelated.slice(0, 3).map((rel) => (
                        <li key={rel.id} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27] mt-2 shrink-0" />
                          <Link
                            href={`/news/${rel.slug}`}
                            className="text-sm font-medium text-[#111827] hover:text-[#0B192C] hover:underline leading-snug"
                          >
                            <span className="text-[#6B7280] font-normal mr-1">
                              {t("Related:", "আরও পড়ুন:")}
                            </span>
                            {lang === "bn" ? rel.titleBn : rel.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            </div>
          )}

          {/* RIGHT COLUMN (3 cols): Market Pulse & Top Reads */}
          <div className="lg:col-span-3 lg:pl-6 order-3 mt-8 lg:mt-0 border-t lg:border-t-0 border-[#E5E7EB] pt-6 lg:pt-0 space-y-7">
            {/* Compact DSE & Currency Mini Market Ticker */}
            <div className="bg-[#F8F9FA] border border-[#E5E7EB] p-4">
              <div className="flex items-center justify-between pb-2.5 border-b border-[#E5E7EB]">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B192C]">
                  {t("Market Pulse • Dhaka", "বাজার সূচক • ঢাকা")}
                </h2>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                  {t("DSE Open", "ডিএসই চালু")}
                </span>
              </div>
              <div className="divide-y divide-[#E5E7EB]">
                {MARKET_METRICS.map((m) => (
                  <div
                    key={m.symbol}
                    className="py-2.5 flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-xs font-bold text-[#111827]">
                        {m.symbol}
                      </p>
                      <p className="text-[10px] text-[#6B7280]">
                        {lang === "bn" ? m.labelBn : m.label}
                      </p>
                    </div>
                    <div className="text-right tabular-nums">
                      <p className="text-xs font-bold text-[#111827]">
                        {m.value}
                      </p>
                      <p
                        className={`text-[11px] font-semibold inline-flex items-center gap-0.5 ${
                          m.up ? "text-emerald-700" : "text-[#DC2626]"
                        }`}
                      >
                        {m.up ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        {m.percent}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Numbered Most Read (1 to 5) */}
            <div>
              <div className="flex items-center justify-between pb-2.5 border-b-2 border-[#0B192C]">
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#0B192C]">
                  {t("Most Read", "সর্বাধিক পঠিত")}
                </h2>
                <Bookmark className="w-3.5 h-3.5 text-[#C59B27]" />
              </div>

              <ol className="divide-y divide-[#E5E7EB]">
                {mostRead.map((item, idx) => (
                  <li key={item.id} className="py-3.5 flex items-start gap-3.5 group">
                    <span className="font-editorial text-2xl font-bold text-[#C59B27] leading-none w-6 shrink-0 pt-0.5">
                      {lang === "bn" ? toBanglaDigits(idx + 1) : idx + 1}
                    </span>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                        {catLabel(item.category)}
                      </span>
                      <Link href={`/news/${item.slug}`} className="block mt-0.5">
                        <h3 className="font-editorial text-[15px] font-semibold text-[#111827] group-hover:text-[#0B192C] leading-snug">
                          {lang === "bn" ? item.titleBn : item.title}
                        </h3>
                      </Link>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 2. SPOTLIGHT & SPECIAL INVESTIGATION STRIP (#F8F9FA)             */}
      {/* ================================================================ */}
      {spotlightArticles.length > 0 && (
        <section className="bg-[#F8F9FA] border-y border-[#E5E7EB] py-11">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between pb-4 border-b border-[#E5E7EB]">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C59B27]">
                  {t("IN-DEPTH JOURNALISM", "গভীর অনুসন্ধান ও ফিচার")}
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0B192C] mt-1">
                  {t("Spotlight & Special Investigations", "বিশেষ অনুসন্ধান ও প্রতিবেদন")}
                </h2>
              </div>
              <Link
                href="/category/national"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#0B192C] hover:text-[#C59B27]"
              >
                {t("All Investigations", "সব অনুসন্ধান")}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-7">
              {spotlightArticles.map((story) => (
                <article
                  key={story.id}
                  className="bg-white border border-[#E5E7EB] flex flex-col group"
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
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C59B27]">
                      {catLabel(story.category)}
                    </span>
                    <Link href={`/news/${story.slug}`} className="mt-1.5">
                      <h3 className="font-editorial text-xl font-bold text-[#111827] group-hover:text-[#0B192C] leading-snug">
                        {lang === "bn" ? story.titleBn : story.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-[#374151] mt-2.5 line-clamp-3 leading-relaxed flex-1">
                      {lang === "bn" ? story.excerptBn : story.excerpt}
                    </p>
                    <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-xs text-[#6B7280]">
                      <span className="font-medium text-[#111827]">
                        {lang === "bn" ? story.author.nameBn : story.author.name}
                      </span>
                      <span>
                        {lang === "bn"
                          ? `${toBanglaDigits(story.readTimeMinutes)} মিনিট`
                          : `${story.readTimeMinutes} min read`}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* 3A. BUSINESS & ECONOMY (Asymmetric 2-story feature + 3 compact)  */}
      {/* ================================================================ */}
      {businessArticles.length > 0 && (
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-12">
          <SectionHeading
            title={t("Business & Economy", "বাণিজ্য ও অর্থনীতি")}
            href="/category/business"
            moreLabel={t("More Business", "আরও বাণিজ্য")}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:divide-x divide-[#E5E7EB] mt-6">
            {/* 2 Featured Stories (8 cols) */}
            <div className="lg:col-span-8 lg:pr-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {businessArticles.slice(0, 2).map((story) => (
                <article key={story.id} className="group">
                  <Link
                    href={`/news/${story.slug}`}
                    className="relative aspect-[16/10] block overflow-hidden bg-[#F8F9FA]"
                  >
                    <Image
                      src={story.imageUrl}
                      alt={lang === "bn" ? story.titleBn : story.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="mt-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#C59B27]">
                      {story.tags[0] ?? catLabel(story.category)}
                    </span>
                    <Link href={`/news/${story.slug}`} className="block mt-1">
                      <h3 className="font-editorial text-xl font-bold text-[#111827] group-hover:text-[#0B192C] leading-snug">
                        {lang === "bn" ? story.titleBn : story.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-[#374151] mt-2 line-clamp-2 leading-relaxed">
                      {lang === "bn" ? story.excerptBn : story.excerpt}
                    </p>
                    <p className="text-xs text-[#6B7280] mt-2.5">
                      {lang === "bn" ? story.author.nameBn : story.author.name} ·{" "}
                      {formatRelativeTime(story.publishedAt, lang)}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* 3 Compact Headlines (4 cols) */}
            <div className="lg:col-span-4 lg:pl-7 mt-7 lg:mt-0 border-t lg:border-t-0 border-[#E5E7EB] pt-5 lg:pt-0 divide-y divide-[#E5E7EB]">
              {businessArticles.slice(2, 5).map((story) => (
                <article key={story.id} className="py-4 first:pt-0 last:pb-0 group">
                  <div className="flex items-center justify-between text-[11px] text-[#6B7280]">
                    <span className="font-bold uppercase tracking-wider text-[#C59B27]">
                      {story.tags[0] ?? catLabel(story.category)}
                    </span>
                    <span>{formatRelativeTime(story.publishedAt, lang)}</span>
                  </div>
                  <Link href={`/news/${story.slug}`} className="block mt-1">
                    <h3 className="font-editorial text-lg font-bold text-[#111827] group-hover:text-[#0B192C] leading-snug">
                      {lang === "bn" ? story.titleBn : story.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-[#6B7280] mt-1.5 line-clamp-2">
                    {lang === "bn" ? story.excerptBn : story.excerpt}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* 3B. WORLD & GEOPOLITICS (4-Card Clean Grid)                      */}
      {/* ================================================================ */}
      {worldArticles.length > 0 && (
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-12">
          <SectionHeading
            title={t("World & Geopolitics", "বিশ্ব ও ভূরাজনীতি")}
            href="/category/world"
            moreLabel={t("More World", "আরও বিশ্ব")}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            {worldArticles.map((story) => (
              <article key={story.id} className="group flex flex-col">
                <Link
                  href={`/news/${story.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8F9FA]"
                >
                  <Image
                    src={story.imageUrl}
                    alt={lang === "bn" ? story.titleBn : story.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="mt-3 flex-1 flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C59B27]">
                    {story.tags[0] ?? catLabel(story.category)}
                  </span>
                  <Link href={`/news/${story.slug}`} className="mt-1">
                    <h3 className="font-editorial text-lg font-bold text-[#111827] group-hover:text-[#0B192C] leading-snug">
                      {lang === "bn" ? story.titleBn : story.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-[#374151] mt-2 line-clamp-2 flex-1">
                    {lang === "bn" ? story.excerptBn : story.excerpt}
                  </p>
                  <p className="text-[11px] text-[#6B7280] mt-2.5">
                    {formatRelativeTime(story.publishedAt, lang)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* 3C. OPINION & EDITORIAL (Circular Author Portraits & Pull Quotes)*/}
      {/* ================================================================ */}
      {opinionArticles.length > 0 && (
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-12">
          <SectionHeading
            title={t("Opinion & Editorial", "মতামত ও সম্পাদকীয়")}
            href="/category/opinion"
            moreLabel={t("All Columns", "সব মতামত")}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:divide-x divide-[#E5E7EB] mt-6 border border-[#E5E7EB] bg-[#F8F9FA]">
            {opinionArticles.map((col) => (
              <article
                key={col.id}
                className="p-6 flex flex-col justify-between group border-b md:border-b-0 border-[#E5E7EB] last:border-b-0"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#C59B27] shrink-0">
                      <Image
                        src={col.author.avatar}
                        alt={lang === "bn" ? col.author.nameBn : col.author.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0B192C]">
                        {lang === "bn" ? col.author.nameBn : col.author.name}
                      </p>
                      <p className="text-[11px] text-[#6B7280] leading-snug">
                        {lang === "bn" ? col.author.roleBn : col.author.role}
                      </p>
                    </div>
                  </div>

                  <Link href={`/news/${col.slug}`} className="block mt-4">
                    <h3 className="font-editorial text-xl font-bold text-[#111827] group-hover:text-[#0B192C] leading-snug">
                      {lang === "bn" ? col.titleBn : col.title}
                    </h3>
                  </Link>

                  {(col.pullQuote || col.subtitle) && (
                    <blockquote className="mt-3 pl-3.5 border-l-2 border-[#C59B27] font-editorial italic text-sm text-[#374151] leading-relaxed">
                      “
                      {lang === "bn"
                        ? col.pullQuoteBn ?? col.subtitleBn
                        : col.pullQuote ?? col.subtitle}
                      ”
                    </blockquote>
                  )}
                </div>

                <Link
                  href={`/news/${col.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#0B192C] hover:text-[#C59B27] mt-5"
                >
                  {t("Read Column", "কলামটি পড়ুন")}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* 3D. TECH & INNOVATION + SPORTS (Side-by-Side 6-Col Split)        */}
      {/* ================================================================ */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:divide-x divide-[#E5E7EB]">
          {/* Tech & AI (6 cols) */}
          <div className="lg:col-span-6 lg:pr-7">
            <SectionHeading
              title={t("Tech & Innovation", "প্রযুক্তি ও উদ্ভাবন")}
              href="/category/tech"
              moreLabel={t("More Tech", "আরও প্রযুক্তি")}
            />
            {techArticles[0] && (
              <div className="mt-5">
                <article className="group">
                  <Link
                    href={`/news/${techArticles[0].slug}`}
                    className="relative aspect-[16/9] block overflow-hidden bg-[#F8F9FA]"
                  >
                    <Image
                      src={techArticles[0].imageUrl}
                      alt={
                        lang === "bn"
                          ? techArticles[0].titleBn
                          : techArticles[0].title
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <Link
                    href={`/news/${techArticles[0].slug}`}
                    className="block mt-3"
                  >
                    <h3 className="font-editorial text-2xl font-bold text-[#111827] group-hover:text-[#0B192C] leading-snug">
                      {lang === "bn"
                        ? techArticles[0].titleBn
                        : techArticles[0].title}
                    </h3>
                  </Link>
                  <p className="text-sm text-[#374151] mt-2 line-clamp-2">
                    {lang === "bn"
                      ? techArticles[0].excerptBn
                      : techArticles[0].excerpt}
                  </p>
                </article>

                <div className="mt-4 pt-4 border-t border-[#E5E7EB] divide-y divide-[#E5E7EB]">
                  {techArticles.slice(1, 3).map((item) => (
                    <article
                      key={item.id}
                      className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-4 group"
                    >
                      <div>
                        <Link href={`/news/${item.slug}`}>
                          <h4 className="font-editorial text-base font-bold text-[#111827] group-hover:text-[#0B192C] leading-snug">
                            {lang === "bn" ? item.titleBn : item.title}
                          </h4>
                        </Link>
                        <p className="text-xs text-[#6B7280] mt-1">
                          {formatRelativeTime(item.publishedAt, lang)}
                        </p>
                      </div>
                      <Link
                        href={`/news/${item.slug}`}
                        className="relative w-24 h-16 shrink-0 overflow-hidden bg-[#F8F9FA]"
                      >
                        <Image
                          src={item.imageUrl}
                          alt={lang === "bn" ? item.titleBn : item.title}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sports (6 cols) */}
          <div className="lg:col-span-6 lg:pl-7 mt-10 lg:mt-0">
            <SectionHeading
              title={t("Sports", "খেলাধুলা")}
              href="/category/sports"
              moreLabel={t("More Sports", "আরও খেলা")}
            />
            {sportsArticles[0] && (
              <div className="mt-5">
                <article className="group">
                  <Link
                    href={`/news/${sportsArticles[0].slug}`}
                    className="relative aspect-[16/9] block overflow-hidden bg-[#F8F9FA]"
                  >
                    <Image
                      src={sportsArticles[0].imageUrl}
                      alt={
                        lang === "bn"
                          ? sportsArticles[0].titleBn
                          : sportsArticles[0].title
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <Link
                    href={`/news/${sportsArticles[0].slug}`}
                    className="block mt-3"
                  >
                    <h3 className="font-editorial text-2xl font-bold text-[#111827] group-hover:text-[#0B192C] leading-snug">
                      {lang === "bn"
                        ? sportsArticles[0].titleBn
                        : sportsArticles[0].title}
                    </h3>
                  </Link>
                  <p className="text-sm text-[#374151] mt-2 line-clamp-2">
                    {lang === "bn"
                      ? sportsArticles[0].excerptBn
                      : sportsArticles[0].excerpt}
                  </p>
                </article>

                <div className="mt-4 pt-4 border-t border-[#E5E7EB] divide-y divide-[#E5E7EB]">
                  {sportsArticles.slice(1, 3).map((item) => (
                    <article
                      key={item.id}
                      className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-4 group"
                    >
                      <div>
                        <Link href={`/news/${item.slug}`}>
                          <h4 className="font-editorial text-base font-bold text-[#111827] group-hover:text-[#0B192C] leading-snug">
                            {lang === "bn" ? item.titleBn : item.title}
                          </h4>
                        </Link>
                        <p className="text-xs text-[#6B7280] mt-1">
                          {formatRelativeTime(item.publishedAt, lang)}
                        </p>
                      </div>
                      <Link
                        href={`/news/${item.slug}`}
                        className="relative w-24 h-16 shrink-0 overflow-hidden bg-[#F8F9FA]"
                      >
                        <Image
                          src={item.imageUrl}
                          alt={lang === "bn" ? item.titleBn : item.title}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 4. MULTIMEDIA & VIDEO BROADCAST BAR (Full-bleed #0B192C)         */}
      {/* ================================================================ */}
      <VideoBroadcastBar videos={videos} />
    </div>
  );
}

function SectionHeading({
  title,
  href,
  moreLabel,
}: {
  title: string;
  href: string;
  moreLabel: string;
}) {
  return (
    <div className="flex items-end justify-between pb-2.5 border-b-2 border-[#0B192C]">
      <div className="flex items-center gap-2.5">
        <span className="w-1.5 h-5 bg-[#C59B27]" />
        <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#0B192C] leading-none">
          {title}
        </h2>
      </div>
      <Link
        href={href}
        className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#6B7280] hover:text-[#0B192C] transition-colors"
      >
        {moreLabel}
        <ArrowRight className="w-3.5 h-3.5 text-[#C59B27]" />
      </Link>
    </div>
  );
}
