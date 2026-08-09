import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { BoothProduct, NewsArticle, XPost } from "@daihuku/shared-types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

async function fetchJson<T>(path: string, fallback: T): Promise<T> {
  if (!API_BASE_URL) return fallback;

  try {
    const { env } = getCloudflareContext();
    const res = await env.API.fetch(`${API_BASE_URL}${path}`);
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export function getBoothProducts() {
  return fetchJson<{ products: BoothProduct[] }>("/booth/products", {
    products: [],
  });
}

export function getXTimeline() {
  return fetchJson<{ posts: XPost[] }>("/x/timeline", { posts: [] });
}

export function getNewsArticles() {
  return fetchJson<{ articles: NewsArticle[] }>("/news", { articles: [] });
}
