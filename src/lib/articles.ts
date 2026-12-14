import { unstable_cache } from "next/cache";
import { DEMO_ARTICLES } from "@/data/demoNews";
import { connectToDatabase } from "@/lib/mongodb";
import { ArticleModel, type ArticleDocument } from "@/models/Article";
import type { Article, CategorySlug } from "@/types/news";

declare global {
  // eslint-disable-next-line no-var
  var _demoArticleStore: Article[] | undefined;
}

function getDemoStore(): Article[] {
  if (!global._demoArticleStore) {
    global._demoArticleStore = DEMO_ARTICLES.map((a) => ({ ...a }));
  }
  return global._demoArticleStore;
}

function serializeDoc(doc: Record<string, unknown>): Article {
  const published = doc.publishedAt instanceof Date
    ? doc.publishedAt.toISOString()
    : String(doc.publishedAt ?? new Date().toISOString());
  const updated = doc.updatedAt instanceof Date
    ? doc.updatedAt.toISOString()
    : String(doc.updatedAt ?? published);

  return {
    id: String(doc._id ?? doc.id ?? doc.slug),
    slug: String(doc.slug),
    title: String(doc.title),
    titleBn: String(doc.titleBn ?? doc.title),
    subtitle: String(doc.subtitle ?? ""),
    subtitleBn: String(doc.subtitleBn ?? doc.subtitle ?? ""),
    excerpt: String(doc.excerpt ?? ""),
    excerptBn: String(doc.excerptBn ?? doc.excerpt ?? ""),
    content: Array.isArray(doc.content) ? doc.content.map(String) : [],
    contentBn: Array.isArray(doc.contentBn) ? doc.contentBn.map(String) : [],
    pullQuote: doc.pullQuote ? String(doc.pullQuote) : undefined,
    pullQuoteBn: doc.pullQuoteBn ? String(doc.pullQuoteBn) : undefined,
    keyTakeaways: Array.isArray(doc.keyTakeaways)
      ? doc.keyTakeaways.map(String)
      : [],
    keyTakeawaysBn: Array.isArray(doc.keyTakeawaysBn)
      ? doc.keyTakeawaysBn.map(String)
      : [],
    category: doc.category as CategorySlug,
    homepagePlacement:
      typeof doc.homepagePlacement === "string"
        ? (doc.homepagePlacement as Article["homepagePlacement"])
        : undefined,
    tags: Array.isArray(doc.tags) ? doc.tags.map(String) : [],
    author: doc.author as Article["author"],
    imageUrl: String(doc.imageUrl),
    imageCaption: String(doc.imageCaption ?? ""),
    imageCaptionBn: String(doc.imageCaptionBn ?? doc.imageCaption ?? ""),
    imageCredit: String(doc.imageCredit ?? "The Bengal Meridian"),
    publishedAt: published,
    updatedAt: updated,
    readTimeMinutes: Number(doc.readTimeMinutes ?? 4),
    isBreaking: Boolean(doc.isBreaking),
    isFeatured: Boolean(doc.isFeatured),
    isSpotlight: Boolean(doc.isSpotlight),
    isLive: Boolean(doc.isLive),
    views: Number(doc.views ?? 1000),
    relatedSlugs: Array.isArray(doc.relatedSlugs)
      ? doc.relatedSlugs.map(String)
      : [],
    videoDuration: doc.videoDuration ? String(doc.videoDuration) : undefined,
    videoEmbedUrl: doc.videoEmbedUrl ? String(doc.videoEmbedUrl) : undefined,
    status: (doc.status as "published" | "draft") ?? "published",
  };
}

async function ensureSeededIfMongo(): Promise<boolean> {
  const conn = await connectToDatabase();
  if (!conn) return false;

  const count = await ArticleModel.countDocuments();
  if (count === 0) {
    const seedPayload = DEMO_ARTICLES.map(({ id: _id, ...rest }) => ({
      ...rest,
      publishedAt: new Date(rest.publishedAt),
      updatedAt: new Date(rest.updatedAt),
    }));
    await ArticleModel.bulkWrite(
      seedPayload.map((article) => ({
        updateOne: {
          filter: { slug: article.slug },
          update: { $setOnInsert: article },
          upsert: true,
        },
      })),
      { ordered: false }
    );
  }
  return true;
}

async function fetchAllArticlesRaw(includeDrafts = false): Promise<Article[]> {
  const hasMongo = await ensureSeededIfMongo();
  if (hasMongo) {
    const filter = includeDrafts ? {} : { status: "published" };
    const docs = await ArticleModel.find(filter)
      .sort({ publishedAt: -1 })
      .lean<ArticleDocument[]>();
    return docs.map((d) => serializeDoc(d as unknown as Record<string, unknown>));
  }

  const store = getDemoStore();
  const filtered = includeDrafts
    ? store
    : store.filter((a) => a.status === "published");
  return [...filtered].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export const getPublishedArticles = unstable_cache(
  async () => fetchAllArticlesRaw(false),
  ["published-articles"],
  { revalidate: 60, tags: ["articles"] }
);

export async function getAllArticlesForAdmin(): Promise<Article[]> {
  return fetchAllArticlesRaw(true);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const hasMongo = await ensureSeededIfMongo();
  if (hasMongo) {
    const doc = await ArticleModel.findOne({ slug }).lean<ArticleDocument | null>();
    return doc ? serializeDoc(doc as unknown as Record<string, unknown>) : null;
  }
  const found = getDemoStore().find((a) => a.slug === slug);
  return found ?? null;
}

export async function getArticlesByCategory(
  category: CategorySlug
): Promise<Article[]> {
  const all = await getPublishedArticles();
  return all.filter((a) => a.category === category);
}

export async function createArticle(
  payload: Omit<Article, "id" | "views"> & { views?: number }
): Promise<Article> {
  const hasMongo = await ensureSeededIfMongo();
  if (hasMongo) {
    if (payload.isFeatured) {
      await ArticleModel.updateMany(
        { isFeatured: true },
        {
          $set: { isFeatured: false },
          $unset: { homepagePlacement: 1 },
        }
      );
    }
    const created = await ArticleModel.create({
      ...payload,
      publishedAt: new Date(payload.publishedAt),
      updatedAt: new Date(payload.updatedAt),
      views: payload.views ?? 1200,
    });
    return serializeDoc(created.toObject() as unknown as Record<string, unknown>);
  }

  const store = getDemoStore();
  if (payload.isFeatured) {
    for (const item of store) {
      item.isFeatured = false;
      item.homepagePlacement = undefined;
    }
  }
  const created: Article = {
    ...payload,
    id: `art-${Date.now()}`,
    views: payload.views ?? 1200,
  };
  store.unshift(created);
  return created;
}

export async function updateArticle(
  idOrSlug: string,
  patch: Partial<Article>
): Promise<Article | null> {
  const hasMongo = await ensureSeededIfMongo();
  if (hasMongo) {
    if (patch.isFeatured) {
      await ArticleModel.updateMany(
        { isFeatured: true },
        {
          $set: { isFeatured: false },
          $unset: { homepagePlacement: 1 },
        }
      );
    }
    const query = idOrSlug.match(/^[0-9a-fA-F]{24}$/)
      ? { _id: idOrSlug }
      : { slug: idOrSlug };
    const updated = await ArticleModel.findOneAndUpdate(
      query,
      { $set: { ...patch, updatedAt: new Date() } },
      { new: true, runValidators: true }
    ).lean<ArticleDocument | null>();
    return updated
      ? serializeDoc(updated as unknown as Record<string, unknown>)
      : null;
  }

  const store = getDemoStore();
  const idx = store.findIndex((a) => a.id === idOrSlug || a.slug === idOrSlug);
  if (idx === -1) return null;

  if (patch.isFeatured) {
    for (const item of store) {
      item.isFeatured = false;
      item.homepagePlacement = undefined;
    }
  }

  store[idx] = {
    ...store[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  return store[idx];
}

export async function deleteArticle(idOrSlug: string): Promise<boolean> {
  const hasMongo = await ensureSeededIfMongo();
  if (hasMongo) {
    const query = idOrSlug.match(/^[0-9a-fA-F]{24}$/)
      ? { _id: idOrSlug }
      : { slug: idOrSlug };
    const res = await ArticleModel.deleteOne(query);
    return res.deletedCount > 0;
  }

  const store = getDemoStore();
  const idx = store.findIndex((a) => a.id === idOrSlug || a.slug === idOrSlug);
  if (idx === -1) return false;
  store.splice(idx, 1);
  return true;
}
