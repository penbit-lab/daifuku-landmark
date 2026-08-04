import type { BoothProduct } from "@daihuku/shared-types";
import { diversify, fetchBoothProducts } from "./booth";
import { MOCK_BOOTH_PRODUCTS } from "./booth-mock";

export interface Env {
  CACHE: KVNamespace;
}

const BOOTH_CACHE_KEY = "booth:products";
const BOOTH_CACHE_TTL_SECONDS = 60 * 60 * 6; // 6時間

async function resolveBoothProducts(): Promise<BoothProduct[]> {
  try {
    return diversify(await fetchBoothProducts());
  } catch (err) {
    // BOOTH側のボット対策(Cloudflareチャレンジ)により直接fetchがブロックされる
    // 場合があるため、解消するまでは実データのスナップショットにフォールバックする。
    console.error("BOOTH fetch failed, falling back to mock data:", err);
    return diversify(MOCK_BOOTH_PRODUCTS);
  }
}

async function getBoothProducts(env: Env): Promise<BoothProduct[]> {
  const cached = await env.CACHE?.get<BoothProduct[]>(
    BOOTH_CACHE_KEY,
    "json",
  ).catch(() => null);
  if (cached) return cached;

  const products = await resolveBoothProducts();
  await env.CACHE?.put(BOOTH_CACHE_KEY, JSON.stringify(products), {
    expirationTtl: BOOTH_CACHE_TTL_SECONDS,
  }).catch(() => {});

  return products;
}

export default {
  async fetch(request, env, ctx): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/booth/products") {
      const products = await getBoothProducts(env);
      return Response.json({ products });
    }

    if (url.pathname === "/x/timeline") {
      return Response.json({ posts: [] });
    }

    if (url.pathname === "/contact" && request.method === "POST") {
      return Response.json({ ok: true });
    }

    return new Response("Not Found", { status: 404 });
  },

  async scheduled(event, env, ctx): Promise<void> {
    const products = await resolveBoothProducts();
    await env.CACHE?.put(BOOTH_CACHE_KEY, JSON.stringify(products), {
      expirationTtl: BOOTH_CACHE_TTL_SECONDS,
    });
  },
} satisfies ExportedHandler<Env>;
