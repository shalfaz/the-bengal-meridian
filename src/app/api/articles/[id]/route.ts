import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { deleteArticle, updateArticle } from "@/lib/articles";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/adminAuth";
import { isHomepagePlacement } from "@/lib/homepagePlacement";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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
    const { id } = await context.params;
    const patch = await request.json();
    if (
      patch.homepagePlacement !== undefined &&
      !isHomepagePlacement(patch.homepagePlacement)
    ) {
      return NextResponse.json(
        { error: "Invalid homepage placement." },
        { status: 400 }
      );
    }
    if (patch.homepagePlacement === "lead") {
      patch.isFeatured = true;
      patch.isSpotlight = false;
    } else if (patch.homepagePlacement === "latest") {
      patch.isBreaking = true;
      patch.isFeatured = false;
      patch.isSpotlight = false;
    } else if (patch.homepagePlacement === "spotlight") {
      patch.isSpotlight = true;
      patch.isFeatured = false;
    } else if (patch.homepagePlacement === "category") {
      patch.isFeatured = false;
      patch.isSpotlight = false;
    } else if (patch.homepagePlacement === "video") {
      patch.category = "video";
      patch.isFeatured = false;
      patch.isSpotlight = false;
    } else if (patch.homepagePlacement === "most-read") {
      patch.isFeatured = false;
      patch.isSpotlight = false;
    }
    const updated = await updateArticle(id, patch);

    if (!updated) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    revalidateTag("articles");
    revalidatePath("/");
    revalidatePath(`/news/${updated.slug}`);
    revalidatePath(`/category/${updated.category}`);

    return NextResponse.json({ article: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update article" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  return PATCH(request, context);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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
    const { id } = await context.params;
    const deleted = await deleteArticle(id);

    if (!deleted) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    revalidateTag("articles");
    revalidatePath("/");

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete article" },
      { status: 500 }
    );
  }
}
