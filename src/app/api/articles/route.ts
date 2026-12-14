import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import {
  createArticle,
  getAllArticlesForAdmin,
  getPublishedArticles,
} from "@/lib/articles";
import { AUTHORS } from "@/data/demoNews";
import { slugify } from "@/lib/format";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/adminAuth";
import { isHomepagePlacement } from "@/lib/homepagePlacement";
import type { CategorySlug } from "@/types/news";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const query = searchParams.get("q")?.trim().toLowerCase();
  const includeDrafts = searchParams.get("all") === "true";
  if (includeDrafts) {
    const sessionToken = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
    if (!(await isValidAdminSession(sessionToken))) {
      return NextResponse.json(
        { error: "Authentication required.", loginUrl: "/admin/login" },
        {
          status: 401,
          headers: { "Cache-Control": "no-store", Location: "/admin/login" },
        }
      );
    }
  }

  const articles = includeDrafts
    ? await getAllArticlesForAdmin()
    : await getPublishedArticles();

  let filtered = articles;

  if (category && category !== "all") {
    filtered = filtered.filter((a) => a.category === category);
  }

  if (query) {
    filtered = filtered.filter(
      (a) =>
        a.title.toLowerCase().includes(query) ||
        a.titleBn.toLowerCase().includes(query) ||
        a.excerpt.toLowerCase().includes(query) ||
        a.author.name.toLowerCase().includes(query) ||
        a.category.toLowerCase().includes(query) ||
        a.tags.some((t) => t.toLowerCase().includes(query))
    );
  }

  return NextResponse.json({ articles: filtered, total: filtered.length });
}

export async function POST(request: NextRequest) {
  const sessionToken = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  if (!(await isValidAdminSession(sessionToken))) {
    return NextResponse.json(
      { error: "Authentication required.", loginUrl: "/admin/login" },
      {
        status: 401,
        headers: { "Cache-Control": "no-store", Location: "/admin/login" },
      }
    );
  }

  try {
    const body = await request.json();
    if (
      body.homepagePlacement !== undefined &&
      !isHomepagePlacement(body.homepagePlacement)
    ) {
      return NextResponse.json(
        { error: "Invalid homepage placement." },
        { status: 400 }
      );
    }
    const title = String(body.title ?? "").trim();
    if (!title) {
      return NextResponse.json(
        { error: "Article title is required" },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const baseSlug = slugify(body.slug || title) || `story-${Date.now()}`;
    const authorKey = String(body.authorKey || "tanvir");
    const author = AUTHORS[authorKey] ?? AUTHORS.tanvir;

    const rawParagraphs = Array.isArray(body.content)
      ? body.content
      : String(body.content ?? "")
          .split(/\n\n+/)
          .map((p) => p.trim())
          .filter(Boolean);

    const content =
      rawParagraphs.length > 0
        ? rawParagraphs
        : [
            String(
              body.excerpt ||
                "Full report from The Bengal Meridian newsroom in Dhaka."
            ),
          ];

    const created = await createArticle({
      slug: `${baseSlug}-${String(Date.now()).slice(-4)}`,
      title,
      titleBn: String(body.titleBn || title),
      subtitle: String(body.subtitle || body.excerpt || ""),
      subtitleBn: String(body.subtitleBn || body.subtitle || body.titleBn || title),
      excerpt: String(body.excerpt || content[0] || ""),
      excerptBn: String(body.excerptBn || body.excerpt || content[0] || ""),
      content,
      contentBn: Array.isArray(body.contentBn) && body.contentBn.length > 0
        ? body.contentBn
        : content,
      pullQuote: body.pullQuote ? String(body.pullQuote) : undefined,
      pullQuoteBn: body.pullQuoteBn ? String(body.pullQuoteBn) : undefined,
      keyTakeaways: Array.isArray(body.keyTakeaways)
        ? body.keyTakeaways
        : String(body.keyTakeaways || "")
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
      keyTakeawaysBn: [],
      category:
        body.homepagePlacement === "video"
          ? "video"
          : ((body.category as CategorySlug) || "national"),
      homepagePlacement: isHomepagePlacement(body.homepagePlacement)
        ? body.homepagePlacement
        : undefined,
      tags: Array.isArray(body.tags)
        ? body.tags
        : String(body.tags || "")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
      author,
      imageUrl:
        String(body.imageUrl || "").trim() ||
        "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1400&q=85",
      imageCaption: String(body.imageCaption || title),
      imageCaptionBn: String(body.imageCaptionBn || body.titleBn || title),
      imageCredit: String(body.imageCredit || "The Bengal Meridian Desk"),
      publishedAt: now,
      updatedAt: now,
      readTimeMinutes: Math.max(2, Math.ceil(content.join(" ").split(" ").length / 180)),
      isBreaking:
        body.homepagePlacement === "latest" || Boolean(body.isBreaking),
      isFeatured:
        body.homepagePlacement === "lead" || Boolean(body.isFeatured),
      isSpotlight:
        body.homepagePlacement === "spotlight" || Boolean(body.isSpotlight),
      isLive: Boolean(body.isLive),
      status: body.status === "draft" ? "draft" : "published",
    });

    revalidateTag("articles");
    revalidatePath("/");
    revalidatePath(`/category/${created.category}`);

    return NextResponse.json({ article: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create article" },
      { status: 500 }
    );
  }
}
