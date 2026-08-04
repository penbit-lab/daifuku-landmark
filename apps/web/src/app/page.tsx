import Hero from "@/components/sections/Hero";
import BoothCarousel from "@/components/sections/BoothCarousel";
import XTimeline from "@/components/sections/XTimeline";
import NewsList from "@/components/sections/NewsList";
import { getBoothProducts, getXTimeline, getNewsArticles } from "@/lib/api";

export default async function Home() {
  const [{ products }, { posts }, { articles }] = await Promise.all([
    getBoothProducts(),
    getXTimeline(),
    getNewsArticles(),
  ]);

  return (
    <div className="h-[calc(100dvh-4rem)] snap-y snap-mandatory overflow-y-auto scroll-smooth">
      <Hero />
      <BoothCarousel products={products} />
      <NewsList articles={articles} />
      <XTimeline posts={posts} />
    </div>
  );
}
