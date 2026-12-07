"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Link2,
  Check,
  Printer,
  Share2,
  Clock,
  Sparkles,
} from "lucide-react";
import type { Article } from "@/types/news";
import { CATEGORY_MAP } from "@/data/categories";
import { useLanguage } from "@/components/LanguageProvider";
import { formatFullDate, formatRelativeTime, toBanglaDigits } from "@/lib/format";

interface ArticleDetailViewProps {
  article: Article;
  relatedArticles: Article[];
}

export function ArticleDetailView({
  article,
  relatedArticles,
}: ArticleDetailViewProps) {
  const { lang, t } = useLanguage();
  const [fontStep, setFontStep] = useState<number>(1); // 0 = sm, 1 = base, 2 = lg, 3 = xl
  const [copied, setCopied] = useState(false);

  const cat = CATEGORY_MAP[article.category];
  const paragraphs =
    lang === "bn" && article.contentBn.length > 0
      ? article.contentBn
      : article.content;
  const takeaways =
    lang === "bn" && article.keyTakeawaysBn.length > 0
      ? article.keyTakeawaysBn
      : article.keyTakeaways;
  const pullQuote =
    lang === "bn"
      ? article.pullQuoteBn ?? article.pullQuote
      : article.pullQuote;

  const fontSizeClasses = [
    "text-[15px] leading-[1.75]",
    "text-[17px] leading-[1.85]",
    "text-[19px] leading-[1.85]",
    "text-[21px] leading-[1.85]",
  ][fontStep];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const shareUrl =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.href)
      : encodeURIComponent(`https://tbmeridian.com/news/${article.slug}`);
  const shareTitle = encodeURIComponent(article.title);

  return (
    <article className="bg-white">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 pt-8 pb-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-[#6B7280] mb-6"
        >
          <Link href="/" className="hover:text-[#0B192C]">
            {t("Home", "প্রচ্ছদ")}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            href={`/category/${article.category}`}
            className="font-semibold text-[#C59B27] hover:underline uppercase tracking-wider"
          >
            {lang === "bn" ? cat.nameBn : cat.nameEn}
          </Link>
        </nav>

        {/* Centered Editorial Header */}
        <header className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2.5 mb-3">
            {article.isLive && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#DC2626] text-white text-[10px] font-bold uppercase tracking-[0.16em]">
                <span className="w-1.5 h-1.5 rounded-full bg-white live-dot" />
                {t("LIVE", "লাইভ")}
              </span>
            )}
            <Link
              href={`/category/${article.category}`}
              className="text-xs font-bold uppercase tracking-[0.18em] text-[#C59B27]"
            >
              {lang === "bn" ? cat.nameBn : cat.nameEn}
            </Link>
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#111827] leading-[1.15] tracking-tight">
            {lang === "bn" ? article.titleBn : article.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#374151] leading-relaxed mt-4 font-normal">
            {lang === "bn" ? article.subtitleBn : article.subtitle}
          </p>

          {/* Reporter Profile & Timestamps */}
          <div className="mt-6 py-4 border-y border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#E5E7EB] shrink-0">
                <Image
                  src={article.author.avatar}
                  alt={
                    lang === "bn" ? article.author.nameBn : article.author.name
                  }
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-[#111827]">
                  {lang === "bn" ? article.author.nameBn : article.author.name}
                </p>
                <p className="text-xs text-[#6B7280]">
                  {lang === "bn" ? article.author.roleBn : article.author.role}
                </p>
              </div>
            </div>

            <div className="text-xs text-[#6B7280] sm:text-right space-y-0.5">
              <p>
                <span className="font-medium text-[#374151]">
                  {t("Published:", "প্রকাশিত:")}
                </span>{" "}
                {formatFullDate(article.publishedAt, lang)}
              </p>
              <p className="inline-flex items-center gap-1.5">
                <Clock className="w-3 h-3" />
                {t("Updated", "হালনাগাদ")}{" "}
                {formatRelativeTime(article.updatedAt, lang)} ·{" "}
                {lang === "bn"
                  ? `${toBanglaDigits(article.readTimeMinutes)} মিনিট পাঠ`
                  : `${article.readTimeMinutes} min read`}
              </p>
            </div>
          </div>
        </header>

        {/* Hero Image */}
        <figure className="max-w-4xl mx-auto mt-7">
          <div className="relative aspect-video w-full overflow-hidden bg-[#F8F9FA]">
            <Image
              src={article.imageUrl}
              alt={lang === "bn" ? article.titleBn : article.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#6B7280] pb-3 border-b border-[#E5E7EB]">
            <span>
              {lang === "bn" ? article.imageCaptionBn : article.imageCaption}
            </span>
            <span className="font-medium text-[#374151] shrink-0">
              {t("Photo:", "ছবি:")} {article.imageCredit}
            </span>
          </figcaption>
        </figure>

        {/* Body Layout with Sticky Left Share & Typography Rail */}
        <div className="max-w-4xl mx-auto mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sticky Share Rail */}
          <aside className="lg:col-span-2">
            <div className="lg:sticky lg:top-28 flex lg:flex-col items-center gap-2 pb-4 lg:pb-0 border-b lg:border-b-0 border-[#E5E7EB]">
              <span className="hidden lg:block text-[10px] font-bold uppercase tracking-[0.18em] text-[#6B7280] mb-1">
                {t("Share", "শেয়ার")}
              </span>

              <button
                type="button"
                onClick={handleCopy}
                title={t("Copy Link", "লিংক কপি করুন")}
                className="w-9 h-9 border border-[#E5E7EB] hover:border-[#0B192C] flex items-center justify-center text-[#374151] hover:text-[#0B192C] transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Link2 className="w-4 h-4" />
                )}
              </button>

              <a
                href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on X"
                className="w-9 h-9 border border-[#E5E7EB] hover:border-[#0B192C] flex items-center justify-center text-xs font-bold text-[#374151] hover:text-[#0B192C] transition-colors"
              >
                𝕏
              </a>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on Facebook"
                className="w-9 h-9 border border-[#E5E7EB] hover:border-[#0B192C] flex items-center justify-center text-xs font-bold text-[#374151] hover:text-[#0B192C] transition-colors"
              >
                f
              </a>

              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on LinkedIn"
                className="w-9 h-9 border border-[#E5E7EB] hover:border-[#0B192C] flex items-center justify-center text-xs font-bold text-[#374151] hover:text-[#0B192C] transition-colors"
              >
                in
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                title={t("Print Article", "প্রিন্ট করুন")}
                className="w-9 h-9 border border-[#E5E7EB] hover:border-[#0B192C] flex items-center justify-center text-[#374151] hover:text-[#0B192C] transition-colors"
              >
                <Printer className="w-4 h-4" />
              </button>

              <div className="lg:mt-3 lg:pt-3 lg:border-t border-[#E5E7EB] flex lg:flex-col items-center gap-1.5 ml-auto lg:ml-0">
                <button
                  type="button"
                  onClick={() => setFontStep((s) => Math.min(3, s + 1))}
                  className="w-9 h-8 border border-[#E5E7EB] hover:border-[#0B192C] text-xs font-bold text-[#0B192C]"
                  title="Increase font size"
                >
                  A+
                </button>
                <button
                  type="button"
                  onClick={() => setFontStep((s) => Math.max(0, s - 1))}
                  className="w-9 h-8 border border-[#E5E7EB] hover:border-[#0B192C] text-xs font-bold text-[#0B192C]"
                  title="Decrease font size"
                >
                  A-
                </button>
              </div>
            </div>
          </aside>

          {/* Main Reading Column */}
          <div className="lg:col-span-10 max-w-3xl">
            {/* Key Takeaways Box */}
            {takeaways.length > 0 && (
              <div className="bg-[#F8F9FA] border border-[#E5E7EB] border-l-4 border-l-[#0B192C] p-5 mb-7">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0B192C] mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
                  {t("Key Takeaways", "মূল সারসংক্ষেপ")}
                </div>
                <ul className="space-y-2">
                  {takeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#374151] leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27] mt-2 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Editorial Prose with Drop Cap & Inline Pull Quote */}
            <div className={`space-y-6 text-[#374151] ${fontSizeClasses}`}>
              {paragraphs.map((para, idx) => (
                <React.Fragment key={idx}>
                  <p className={idx === 0 ? "editorial-dropcap" : ""}>{para}</p>
                  {idx === 1 && pullQuote && (
                    <blockquote className="my-8 py-4 pl-6 pr-4 border-l-4 border-[#C59B27] bg-[#F8F9FA]">
                      <p className="font-editorial italic text-xl sm:text-2xl text-[#0B192C] leading-snug">
                        “{pullQuote}”
                      </p>
                    </blockquote>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Topic Tags */}
            {article.tags.length > 0 && (
              <div className="mt-10 pt-6 border-t border-[#E5E7EB] flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#6B7280] mr-1">
                  {t("Topics:", "বিষয়সমূহ:")}
                </span>
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium bg-[#F8F9FA] border border-[#E5E7EB] text-[#374151]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Author Bio Box */}
            {article.author.bio && (
              <div className="mt-8 p-5 bg-[#F8F9FA] border border-[#E5E7EB] flex items-start gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border border-[#C59B27] shrink-0">
                  <Image
                    src={article.author.avatar}
                    alt={article.author.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#C59B27] font-bold">
                    {t("About the Correspondent", "প্রতিবেদক পরিচিতি")}
                  </p>
                  <p className="font-editorial text-lg font-bold text-[#111827] mt-0.5">
                    {lang === "bn" ? article.author.nameBn : article.author.name}
                  </p>
                  <p className="text-xs text-[#374151] mt-1 leading-relaxed">
                    {lang === "bn"
                      ? article.author.bioBn ?? article.author.bio
                      : article.author.bio}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* More in [Category] Grid */}
        {relatedArticles.length > 0 && (
          <section className="mt-16 pt-8 border-t-2 border-[#0B192C]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-editorial text-2xl font-bold text-[#0B192C]">
                {t(
                  `More in ${cat.nameEn}`,
                  `${cat.nameBn} বিভাগে আরও পড়ুন`
                )}
              </h2>
              <Link
                href={`/category/${article.category}`}
                className="text-xs font-semibold uppercase tracking-wider text-[#C59B27] hover:text-[#0B192C] inline-flex items-center gap-1"
              >
                <Share2 className="w-3.5 h-3.5" />
                {t("View Section", "সম্পূর্ণ বিভাগ")}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedArticles.slice(0, 3).map((rel) => (
                <article key={rel.id} className="group">
                  <Link
                    href={`/news/${rel.slug}`}
                    className="relative aspect-[16/10] block overflow-hidden bg-[#F8F9FA]"
                  >
                    <Image
                      src={rel.imageUrl}
                      alt={lang === "bn" ? rel.titleBn : rel.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <Link href={`/news/${rel.slug}`} className="block mt-3">
                    <h3 className="font-editorial text-lg font-bold text-[#111827] group-hover:text-[#0B192C] leading-snug">
                      {lang === "bn" ? rel.titleBn : rel.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-[#6B7280] mt-1.5">
                    {formatRelativeTime(rel.publishedAt, lang)}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
