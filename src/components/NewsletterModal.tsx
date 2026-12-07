"use client";

import React, { useState } from "react";
import { X, Mail, CheckCircle2, Newspaper } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface UtilityModalProps {
  mode: "newsletter" | "epaper" | null;
  onClose: () => void;
}

export function UtilityModal({ mode, onClose }: UtilityModalProps) {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [edition, setEdition] = useState("morning");
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0B192C]/65 backdrop-blur-[2px] p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-lg bg-white border border-[#E5E7EB] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0B192C] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {mode === "newsletter" ? (
              <Mail className="w-5 h-5 text-[#C59B27]" />
            ) : (
              <Newspaper className="w-5 h-5 text-[#C59B27]" />
            )}
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B27]">
              {mode === "newsletter"
                ? t("Meridian Briefings", "মেরিডিয়ান ব্রিফিংস")
                : t("Today's Digital Broadsheet", "আজকের ডিজিটাল ই-পেপার")}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white/70 hover:text-white p-1"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {mode === "newsletter" ? (
          <div className="p-6">
            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
                <h3 className="font-editorial text-2xl font-bold text-[#111827]">
                  {t("Welcome to The Meridian Briefing", "মেরিডিয়ান ব্রিফিংয়ে স্বাগতম")}
                </h3>
                <p className="text-sm text-[#374151] mt-2">
                  {t(
                    `Daily Dhaka & Global dispatches will be delivered to ${email} every morning at 07:00 BST.`,
                    `প্রতিদিন সকাল ৭:০০টায় ${email} ঠিকানায় আমাদের নির্বাচিত সংবাদ পাঠানো হবে।`
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setEmail("");
                    onClose();
                  }}
                  className="mt-5 px-5 py-2 bg-[#0B192C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#152A47]"
                >
                  {t("Return to Portal", "পোর্টালে ফিরুন")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="font-editorial text-2xl font-bold text-[#111827]">
                    {t(
                      "Essential Journalism, Delivered at Dawn.",
                      "সকালের অপরিহার্য সংবাদ ও বিশ্লেষণ।"
                    )}
                  </h3>
                  <p className="text-sm text-[#6B7280] mt-1">
                    {t(
                      "Join 140,000+ policymakers, executives, and global readers receiving The Bengal Meridian's curated briefings.",
                      "১ লাখ ৪০ হাজারের বেশি পাঠকের সঙ্গে যুক্ত হয়ে প্রতিদিন সকালে গুরুত্বপূর্ণ বিশ্লেষণ পান।"
                    )}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setEdition("morning")}
                    className={`p-3 text-left border transition-colors ${
                      edition === "morning"
                        ? "border-[#0B192C] bg-[#F8F9FA]"
                        : "border-[#E5E7EB]"
                    }`}
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0B192C]">
                      {t("Dhaka Morning", "ঢাকা প্রভাতী")}
                    </p>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      {t("07:00 BST • National & Markets", "সকাল ৭:০০ • জাতীয় ও বাজার")}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEdition("global")}
                    className={`p-3 text-left border transition-colors ${
                      edition === "global"
                        ? "border-[#0B192C] bg-[#F8F9FA]"
                        : "border-[#E5E7EB]"
                    }`}
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0B192C]">
                      {t("South Asia Weekly", "দক্ষিণ এশিয়া সাপ্তাহিক")}
                    </p>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      {t("Fridays • Geopolitics & Tech", "শুক্রবার • ভূরাজনীতি ও প্রযুক্তি")}
                    </p>
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#374151] mb-1.5">
                    {t("Email Address", "ইমেইল ঠিকানা")}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="editor@organization.com"
                    className="w-full px-3.5 py-2.5 border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#0B192C]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#0B192C] text-white text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#152A47] transition-colors"
                >
                  {t("Subscribe Free", "বিনামূল্যে সাবস্ক্রাইব করুন")}
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="p-6 space-y-4">
            <div className="border border-[#E5E7EB] bg-[#F8F9FA] p-5 text-center">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#C59B27] font-semibold">
                {t("DHAKA METROPOLITAN PRINT REPLICA", "ঢাকা মেট্রোপলিটন প্রিন্ট সংস্করণ")}
              </p>
              <h3 className="font-editorial text-3xl font-bold text-[#0B192C] mt-1 tracking-tight">
                THE BENGAL MERIDIAN
              </h3>
              <p className="text-[11px] text-[#6B7280] mt-1 border-y border-[#E5E7EB] py-1">
                {t(
                  "Vol. XIV • No. 341 • Monday, December 7, 2026 • 24 Pages • Tk 15",
                  "বর্ষ ১৪ • সংখ্যা ৩৪১ • সোমবার, ৭ ডিসেম্বর ২০২৬ • ২৪ পৃষ্ঠা • ১৫ টাকা"
                )}
              </p>
              <div className="mt-4 text-left space-y-2">
                <p className="font-editorial font-bold text-base text-[#111827] leading-snug">
                  {t(
                    "LEAD: Dhaka Metro Rail Achieves Historic Underground Tunnel Breakthrough Linking Airport to Kamalapur",
                    "প্রধান সংবাদ: বিমানবন্দর থেকে কমলাপুর—ঢাকা মেট্রোরেল লাইন-১-এর ঐতিহাসিক ভূগর্ভস্থ টানেল সংযোগ সম্পন্ন"
                  )}
                </p>
                <p className="text-xs text-[#374151]">
                  {t(
                    "INSIDE: Bangladesh Bank holds rate at 2-year inflation low (P. 9) • Sundarbans Blue-Carbon Investigation (P. 14) • Tigers 2–0 Test Sweep (P. 22)",
                    "ভেতরের পাতায়: দুই বছরের সর্বনিম্ন মূল্যস্ফীতি (পৃ. ৯) • সুন্দরবন ব্লু-কার্বন অনুসন্ধান (পৃ. ১৪) • বাংলাদেশের ২-০ টেস্ট সিরিজ জয় (পৃ. ২২)"
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-[#6B7280]">
              <span>{t("Published by Elitebanga Group", "এলিটবঙ্গ গ্রুপের একটি প্রকাশনা")}</span>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-[#0B192C] text-white font-semibold uppercase tracking-wider hover:bg-[#152A47]"
              >
                {t("Read Digital Edition", "ডিজিটাল সংস্করণ পড়ুন")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
