import type { NewsArticle } from "@daihuku/shared-types";

export default function NewsList({ articles }: { articles: NewsArticle[] }) {
  return (
    <section id="news" className="bg-white px-4 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
          NEWS
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
          お知らせ
        </h2>
        {articles.length === 0 ? (
          <p className="mt-6 text-brand-charcoal/60">お知らせなし(準備中)</p>
        ) : (
          <ul className="mt-8 divide-y divide-brand-pink/40">
            {articles.map((article) => (
              <li key={article.id} className="py-4">
                <p className="text-brand-charcoal">{article.title}</p>
                <p className="mt-1 text-sm text-brand-charcoal/50">
                  {article.publishedAt}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
