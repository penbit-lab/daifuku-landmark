import NewsList from "@/components/sections/NewsList";
import { getNewsArticles } from "@/lib/api";

export default async function NewsPage() {
  const { articles } = await getNewsArticles();
  return <NewsList articles={articles} />;
}
