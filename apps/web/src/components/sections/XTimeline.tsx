import type { XPost } from "@daihuku/shared-types";

export default function XTimeline({ posts }: { posts: XPost[] }) {
  return (
    <section className="flex min-h-full snap-start flex-col justify-center px-4 py-16">
      <div className="mx-auto w-full max-w-5xl">
        <h2 className="text-2xl font-bold">X投稿</h2>
        {posts.length === 0 ? (
          <p className="mt-4 text-gray-500">投稿データなし(API未接続 / 準備中)</p>
        ) : (
          <ul className="mt-4 space-y-4">
            {posts.map((post) => (
              <li key={post.id} className="border p-4">
                <p>{post.text}</p>
                <a href={post.url} className="text-sm text-gray-500">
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
