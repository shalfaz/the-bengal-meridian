import type { Language } from "@/types/news";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBanglaDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function formatRelativeTime(isoDate: string, lang: Language = "en"): string {
  const now = new Date("2026-12-07T10:05:00+06:00").getTime();
  const then = new Date(isoDate).getTime();
  const diffMs = Math.max(0, now - then);
  const diffMin = Math.floor(diffMs / 60000);

  if (diffMin < 2) {
    return lang === "bn" ? "এইমাত্র" : "Just now";
  }
  if (diffMin < 60) {
    return lang === "bn"
      ? `${toBanglaDigits(diffMin)} মিনিট আগে`
      : `${diffMin}m ago`;
  }
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) {
    return lang === "bn"
      ? `${toBanglaDigits(diffHours)} ঘণ্টা আগে`
      : `${diffHours}h ago`;
  }
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) {
    return lang === "bn"
      ? `${toBanglaDigits(diffDays)} দিন আগে`
      : `${diffDays}d ago`;
  }

  return formatFullDate(isoDate, lang);
}

export function formatFullDate(isoDate: string, lang: Language = "en"): string {
  const date = new Date(isoDate);
  if (lang === "bn") {
    return new Intl.DateTimeFormat("bn-BD", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Dhaka",
    }).format(date);
  }
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Dhaka",
  }).format(date);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 90);
}
