import type { Metadata } from "next";
import NewsList from "@/components/sections/NewsList";
import { getNewsArticles } from "@/lib/api";

export const metadata: Metadata = {
  title: "お知らせ",
  description:
    "就労継続支援B型ランドマークからのお知らせ一覧。イベントや制作実績、事業所からの最新情報をお届けします。",
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const { articles } = await getNewsArticles();
  return <NewsList articles={articles} />;
}
