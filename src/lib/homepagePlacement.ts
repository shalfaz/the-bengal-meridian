import type { Article, HomepagePlacement } from "@/types/news";

export const HOMEPAGE_PLACEMENTS: {
  value: HomepagePlacement;
  label: string;
}[] = [
  { value: "lead", label: "Lead Cover Story" },
  { value: "latest", label: "Latest Wire / Breaking" },
  { value: "most-read", label: "Most Read" },
  { value: "spotlight", label: "Spotlight & Investigations" },
  { value: "category", label: "Category Section" },
  { value: "video", label: "Video Reports" },
];

export function isHomepagePlacement(
  value: unknown
): value is HomepagePlacement {
  return HOMEPAGE_PLACEMENTS.some((placement) => placement.value === value);
}

export function getHomepagePlacement(
  article: Article,
  articles: Article[]
): HomepagePlacement {
  if (isHomepagePlacement(article.homepagePlacement)) {
    return article.homepagePlacement;
  }
  if (article.category === "video") return "video";
  if (article.isFeatured) return "lead";
  if (article.isSpotlight) return "spotlight";

  const homepageArticles = articles.filter(
    (item) => item.category !== "video" && item.status === "published"
  );
  if (
    homepageArticles
      .slice()
      .sort((a, b) => b.views - a.views)
      .slice(0, 5)
      .some((item) => item.id === article.id)
  ) {
    return "most-read";
  }

  const lead = homepageArticles.find((item) => item.isFeatured) ?? homepageArticles[0];
  const latest = homepageArticles
    .filter(
      (item) =>
        item.id !== lead?.id &&
        !item.isSpotlight &&
        item.category !== "opinion"
    )
    .slice(0, 5);
  if (latest.some((item) => item.id === article.id)) return "latest";
  return "category";
}

export function getHomepagePlacementLabel(
  placement: HomepagePlacement,
  categoryLabel: string
): string {
  if (placement === "category") return `Category · ${categoryLabel}`;
  return HOMEPAGE_PLACEMENTS.find((item) => item.value === placement)?.label ??
    "Category Section";
}
