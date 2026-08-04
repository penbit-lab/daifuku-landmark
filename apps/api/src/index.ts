import type { BoothProduct } from "@daihuku/shared-types";
import { MOCK_BOOTH_PRODUCTS } from "./booth-mock";

export interface Env {
  CACHE: KVNamespace;
}

const BOOTH_CACHE_KEY = "booth:products";

/**
 * BOOTH商品データはGitHub Actions(sync-booth.yml)がcurl経由で定期取得し、
 * KVへ直接書き込む。Worker自身のfetchはBOOTH側のボット対策でブロックされる
 * ため、ここではKVを読むだけ(未同期時のみモックにフォールバック)。
 */
async function getBoothProducts(env: Env): Promise<BoothProduct[]> {
  const cached = await env.CACHE?.get<BoothProduct[]>(
    BOOTH_CACHE_KEY,
    "json",
  ).catch(() => null);
  return cached ?? MOCK_BOOTH_PRODUCTS;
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
} satisfies ExportedHandler<Env>;
