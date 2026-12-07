"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, X, Clock, ArrowUpRight, Radio } from "lucide-react";
import type { Article } from "@/types/news";
import { useLanguage } from "@/components/LanguageProvider";
import { formatRelativeTime } from "@/lib/format";

interface VideoBroadcastBarProps {
  videos: Article[];
}

export function VideoBroadcastBar({ videos }: VideoBroadcastBarProps) {
  const { lang, t } = useLanguage();
  const [activeVideo, setActiveVideo] = useState<Article | null>(null);

  if (videos.length === 0) return null;

  return (
    <>
      <section className="bg-[#0B192C] text-white py-12 mt-12">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-white/15">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#C59B27]">
                <Radio className="w-3.5 h-3.5" />
                {t("MERIDIAN BROADCAST", "মেরিডিয়ান ব্রডকাস্ট")}
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-white mt-1">
                {t("Video Reports & Studio Analysis", "ভিডিও প্রতিবেদন ও স্টুডিও বিশ্লেষণ")}
              </h2>
            </div>
            <Link
              href="/category/video"
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#C59B27] hover:text-white transition-colors"
            >
              {t("All Broadcasts", "সব ভিডিও")}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 4-column Video Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-7">
            {videos.slice(0, 4).map((video) => (
              <article key={video.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="relative aspect-video w-full overflow-hidden bg-[#152A47] text-left focus:outline-none"
                >
                  <Image
                    src={video.imageUrl}
                    alt={lang === "bn" ? video.titleBn : video.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/80 via-transparent to-transparent" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-[#C59B27] text-[#0B192C] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </span>
                  {video.videoDuration && (
                    <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-[#0B192C]/90 text-white text-[11px] font-semibold tabular-nums border border-white/15">
                      {video.videoDuration}
                    </span>
                  )}
                </button>

                <div className="mt-3 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-[11px] text-white/60">
                    <span className="text-[#C59B27] font-semibold uppercase tracking-wider">
                      {t("Video", "ভিডিও")}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatRelativeTime(video.publishedAt, lang)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="text-left mt-1.5"
                  >
                    <h3 className="font-editorial text-base font-semibold text-white group-hover:text-[#C59B27] transition-colors leading-snug line-clamp-3">
                      {lang === "bn" ? video.titleBn : video.title}
                    </h3>
                  </button>
                  <p className="text-xs text-white/60 mt-2">
                    {lang === "bn" ? video.author.nameBn : video.author.name}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Video Modal Player */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Video Broadcast Player"
        >
          <div
            className="w-full max-w-3xl bg-[#0B192C] border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/15">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#DC2626] text-white text-[10px] font-bold uppercase tracking-wider">
                  {t("BROADCAST", "ব্রডকাস্ট")}
                </span>
                <span className="text-xs text-white/75">
                  {activeVideo.videoDuration}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="text-white/75 hover:text-white p-1"
                aria-label="Close video player"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Broadcast Stage */}
            <div className="relative aspect-video bg-black">
              <Image
                src={activeVideo.imageUrl}
                alt={lang === "bn" ? activeVideo.titleBn : activeVideo.title}
                fill
                className="object-cover opacity-50"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-t from-[#0B192C] via-[#0B192C]/40 to-transparent">
                <div className="w-16 h-16 rounded-full bg-[#C59B27] text-[#0B192C] flex items-center justify-center mb-4 shadow-xl">
                  <Play className="w-7 h-7 fill-current ml-1" />
                </div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C59B27]">
                  {t("MERIDIAN HD STREAM READY", "মেরিডিয়ান এইচডি স্ট্রিম")}
                </p>
                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-white max-w-xl mt-2">
                  {lang === "bn" ? activeVideo.titleBn : activeVideo.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 max-w-lg mt-2">
                  {lang === "bn" ? activeVideo.subtitleBn : activeVideo.subtitle}
                </p>
              </div>
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15">
              <div>
                <p className="text-xs text-white/60">
                  {t("Reported by", "প্রতিবেদক")}{" "}
                  <span className="text-white font-medium">
                    {lang === "bn"
                      ? activeVideo.author.nameBn
                      : activeVideo.author.name}
                  </span>
                </p>
              </div>
              <Link
                href={`/news/${activeVideo.slug}`}
                onClick={() => setActiveVideo(null)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#C59B27] text-[#0B192C] text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
              >
                {t("Read Full Transcript & Report", "পূর্ণাঙ্গ প্রতিবেদন পড়ুন")}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
