import type { XPost } from "@daihuku/shared-types";

export default function XTimeline({ posts }: { posts: XPost[] }) {
  return (
    <section className="bg-brand-pink/20 px-4 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
          X (TWITTER)
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
          X投稿
        </h2>
        {posts.length === 0 ? (
          <p className="mt-6 text-brand-charcoal/60">投稿データなし(準備中)</p>
        ) : (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {posts.map((post) => (
              <li
                key={post.id}
                className="rounded-2xl border border-brand-pink/50 bg-white p-4"
              >
                <p className="text-sm text-brand-charcoal">{post.text}</p>
                <a
                  href={post.url}
                  className="mt-2 block text-xs text-brand-charcoal/50"
                >
                  {post.createdAt}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
