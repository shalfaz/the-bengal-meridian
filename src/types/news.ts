export type Language = "en" | "bn";

export type CategorySlug =
  | "national"
  | "politics"
  | "business"
  | "world"
  | "tech"
  | "sports"
  | "opinion"
  | "culture"
  | "video";

export type HomepagePlacement =
  | "lead"
  | "latest"
  | "most-read"
  | "spotlight"
  | "category"
  | "video";

export interface CategoryMeta {
  slug: CategorySlug;
  nameEn: string;
  nameBn: string;
  descriptionEn: string;
  descriptionBn: string;
}

export interface AuthorProfile {
  name: string;
  nameBn: string;
  role: string;
  roleBn: string;
  avatar: string;
  bio?: string;
  bioBn?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  excerpt: string;
  excerptBn: string;
  content: string[];
  contentBn: string[];
  pullQuote?: string;
  pullQuoteBn?: string;
  keyTakeaways: string[];
  keyTakeawaysBn: string[];
  category: CategorySlug;
  homepagePlacement?: HomepagePlacement;
  tags: string[];
  author: AuthorProfile;
  imageUrl: string;
  imageCaption: string;
  imageCaptionBn: string;
  imageCredit: string;
  publishedAt: string;
  updatedAt: string;
  readTimeMinutes: number;
  isBreaking: boolean;
  isFeatured: boolean;
  isSpotlight: boolean;
  isLive?: boolean;
  views: number;
  relatedSlugs?: string[];
  videoDuration?: string;
  videoEmbedUrl?: string;
  status: "published" | "draft";
}

export interface MarketMetric {
  symbol: string;
  label: string;
  labelBn: string;
  value: string;
  change: string;
  percent: string;
  up: boolean;
}
