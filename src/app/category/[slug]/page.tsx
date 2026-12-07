import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATEGORY_MAP } from "@/data/categories";
import { getArticlesByCategory } from "@/lib/articles";
import { CategoryArchiveView } from "@/components/CategoryArchiveView";
import type { CategorySlug } from "@/types/news";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = CATEGORY_MAP[slug as CategorySlug];
  if (!meta) return { title: "Section Not Found" };
  return {
    title: meta.nameEn,
    description: meta.descriptionEn,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = CATEGORY_MAP[slug as CategorySlug];
  if (!meta) {
    notFound();
  }

  const articles = await getArticlesByCategory(meta.slug);
  return <CategoryArchiveView category={meta} articles={articles} />;
}
