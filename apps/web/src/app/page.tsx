import Hero from "@/components/sections/Hero";
import Service from "@/components/sections/Service";
import About from "@/components/sections/About";
import Activities from "@/components/sections/Activities";
import Voice from "@/components/sections/Voice";
import Media from "@/components/sections/Media";
import BoothCarousel from "@/components/sections/BoothCarousel";
import NewsList from "@/components/sections/NewsList";
import Company from "@/components/sections/Company";
import Flow from "@/components/sections/Flow";
import QA from "@/components/sections/QA";
import Access from "@/components/sections/Access";
import Contact from "@/components/sections/Contact";
import Staff from "@/components/sections/Staff";
import { getBoothProducts, getNewsArticles } from "@/lib/api";

export default async function Home() {
  const [{ products }, { articles }] = await Promise.all([
    getBoothProducts(),
    getNewsArticles(),
  ]);

  return (
    <div>
      <Hero />
      <Service />
      <About />
      <Activities />
      <Voice />
      <Media />
      <BoothCarousel products={products} />
      <NewsList articles={articles} />
      <Flow />
      <QA />
      <Access />
      <Contact />
      <Staff />
      <Company />
    </div>
  );
}
