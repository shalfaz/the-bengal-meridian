import React from "react";
import type { Metadata } from "next";
import { getAllArticlesForAdmin } from "@/lib/articles";
import { NewsroomAdmin } from "@/components/NewsroomAdmin";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Newsroom CMS",
  description: "Editorial management dashboard for The Bengal Meridian.",
};

export default async function AdminPage() {
  const articles = await getAllArticlesForAdmin();
  return <NewsroomAdmin initialArticles={articles} />;
}
