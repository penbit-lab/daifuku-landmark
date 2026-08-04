import type { NewsArticle } from "@daihuku/shared-types";

export default function NewsList({ articles }: { articles: NewsArticle[] }) {
  return (
    <section className="flex min-h-full snap-start flex-col justify-center px-4 py-16">
      <div className="mx-auto w-full max-w-5xl">
        <h2 className="text-2xl font-bold">お知らせ</h2>
        {articles.length === 0 ? (
          <p className="mt-4 text-gray-500">お知らせなし(microCMS未接続 / 準備中)</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {articles.map((article) => (
              <li key={article.id} className="border-b py-2">
                <p>{article.title}</p>
                <p className="text-sm text-gray-500">{article.publishedAt}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
