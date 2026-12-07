import type { CategoryMeta, CategorySlug, MarketMetric } from "@/types/news";

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "national",
    nameEn: "National",
    nameBn: "জাতীয়",
    descriptionEn:
      "Authoritative reporting on infrastructure, governance, climate resilience, and civic life across Bangladesh.",
    descriptionBn:
      "বাংলাদেশের অবকাঠামো, সুশাসন, জলবায়ু সহনশীলতা এবং জনজীবনের নির্ভরযোগ্য সংবাদ।",
  },
  {
    slug: "politics",
    nameEn: "Politics",
    nameBn: "রাজনীতি",
    descriptionEn:
      "Parliamentary affairs, public policy reform, constitutional debate, and diplomatic statecraft.",
    descriptionBn:
      "সংসদীয় কার্যক্রম, নীতিনির্ধারণ, সাংবিধানিক সংস্কার এবং কূটনৈতিক বিশ্লেষণ।",
  },
  {
    slug: "business",
    nameEn: "Business & Economy",
    nameBn: "বাণিজ্য ও অর্থনীতি",
    descriptionEn:
      "Markets, banking, exports, trade corridors, and macroeconomic analysis from Dhaka to global financial hubs.",
    descriptionBn:
      "পুঁজিবাজার, ব্যাংকিং, রপ্তানি, বাণিজ্য করিডোর এবং সামষ্টিক অর্থনীতির গভীর বিশ্লেষণ।",
  },
  {
    slug: "world",
    nameEn: "World",
    nameBn: "বিশ্ব",
    descriptionEn:
      "International affairs, South Asian geopolitics, global diplomacy, and multilateral economic shifts.",
    descriptionBn:
      "আন্তর্জাতিক সম্পর্ক, দক্ষিণ এশিয়ার ভূরাজনীতি এবং বৈশ্বিক অর্থনৈতিক পরিবর্তন।",
  },
  {
    slug: "tech",
    nameEn: "Tech & AI",
    nameBn: "প্রযুক্তি ও এআই",
    descriptionEn:
      "Artificial intelligence, semiconductor engineering, digital infrastructure, and startup ecosystems.",
    descriptionBn:
      "কৃত্রিম বুদ্ধিমত্তা, সেমিকন্ডাক্টর, ডিজিটাল অবকাঠামো এবং প্রযুক্তি স্টার্টআপ।",
  },
  {
    slug: "sports",
    nameEn: "Sports",
    nameBn: "খেলাধুলা",
    descriptionEn:
      "International cricket, domestic football, athletics, and tactical match analysis.",
    descriptionBn:
      "আন্তর্জাতিক ক্রিকেট, ফুটবল, অ্যাথলেটিক্স এবং ম্যাচের কৌশলগত বিশ্লেষণ।",
  },
  {
    slug: "opinion",
    nameEn: "Opinion",
    nameBn: "মতামত",
    descriptionEn:
      "Lead editorials, expert columns, and policy essays from leading thinkers, economists, and diplomats.",
    descriptionBn:
      "সম্পাদকীয়, বিশেষজ্ঞ কলাম এবং নীতি-বিশ্লেষণমূলক প্রবন্ধ।",
  },
  {
    slug: "culture",
    nameEn: "Culture & Lifestyle",
    nameBn: "সংস্কৃতি ও জীবনধারা",
    descriptionEn:
      "Architecture, literature, artisanal heritage, cinema, and contemporary arts across Bengal.",
    descriptionBn:
      "স্থাপত্য, সাহিত্য, ঐতিহ্যবাহী কারুশিল্প, চলচ্চিত্র এবং সমসাময়িক শিল্পকলা।",
  },
  {
    slug: "video",
    nameEn: "Video",
    nameBn: "ভিডিও",
    descriptionEn:
      "Meridian Broadcast documentaries, market briefings, field dispatches, and live studio analysis.",
    descriptionBn:
      "মেরিডিয়ান ব্রডকাস্টের প্রামাণ্যচিত্র, বাজার বিশ্লেষণ এবং মাঠ পর্যায়ের ভিডিও প্রতিবেদন।",
  },
];

export const CATEGORY_MAP: Record<CategorySlug, CategoryMeta> = CATEGORIES.reduce(
  (acc, item) => {
    acc[item.slug] = item;
    return acc;
  },
  {} as Record<CategorySlug, CategoryMeta>
);

export const MARKET_METRICS: MarketMetric[] = [
  {
    symbol: "DSEX",
    label: "Dhaka Stock Exchange",
    labelBn: "ডিএসইএক্স সূচক",
    value: "5,842.65",
    change: "+48.20",
    percent: "+0.83%",
    up: true,
  },
  {
    symbol: "DS30",
    label: "DSE Blue Chip 30",
    labelBn: "ডিএস৩০ সূচক",
    value: "2,134.18",
    change: "+19.45",
    percent: "+0.92%",
    up: true,
  },
  {
    symbol: "USD/BDT",
    label: "Interbank Spot",
    labelBn: "ডলার / টাকা",
    value: "119.50",
    change: "-0.15",
    percent: "-0.13%",
    up: false,
  },
  {
    symbol: "EUR/BDT",
    label: "Euro Interbank",
    labelBn: "ইউরো / টাকা",
    value: "129.85",
    change: "+0.42",
    percent: "+0.32%",
    up: true,
  },
];
