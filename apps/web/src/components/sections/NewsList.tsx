import Image from "next/image";
import type { NewsArticle } from "@daihuku/shared-types";

function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(
    d.getDate(),
  ).padStart(2, "0")}`;
}

export default function NewsList({ articles }: { articles: NewsArticle[] }) {
  return (
    <section id="news" className="bg-white px-4 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
          NEWS
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
          お知らせ・コラム
        </h2>
        {articles.length === 0 ? (
          <p className="mt-6 text-brand-charcoal/60">お知らせなし(準備中)</p>
        ) : (
          <ul className="mt-8 divide-y divide-brand-pink/40">
            {articles.map((article) => (
              <li key={article.id} className="flex items-center gap-4 py-4">
                {article.image ? (
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-brand-pink/20">
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-12 w-12 shrink-0 rounded-xl bg-brand-pink/20" />
                )}

                <span className="shrink-0 rounded-full bg-brand-pink/30 px-3 py-1 text-xs font-bold text-brand-pink-deep">
                  {article.type}
                </span>

                <p className="min-w-0 flex-1 truncate text-brand-charcoal">
                  {article.title}
                </p>

                <span className="shrink-0 text-sm text-brand-charcoal/50">
                  {formatDate(article.publishedAt)}
                  {article.author ? ` / ${article.author}` : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
