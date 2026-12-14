import React from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAllArticlesForAdmin } from "@/lib/articles";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/adminAuth";
import { NewsroomAdmin } from "@/components/NewsroomAdmin";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Newsroom CMS",
  description: "Editorial management dashboard for The Bengal Meridian.",
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  if (
    !(await isValidAdminSession(
      cookieStore.get(ADMIN_SESSION_COOKIE)?.value
    ))
  ) {
    redirect("/admin/login");
  }

  const articles = await getAllArticlesForAdmin();
  return <NewsroomAdmin initialArticles={articles} />;
}
