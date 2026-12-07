import React from "react";
import { getPublishedArticles } from "@/lib/articles";
import { HomeBroadsheet } from "@/components/HomeBroadsheet";

export const revalidate = 60;

export default async function HomePage() {
  const articles = await getPublishedArticles();
  return <HomeBroadsheet articles={articles} />;
}
