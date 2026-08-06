import type {
  BoothProduct,
  MicroCMSListResponse,
  MicroCMSNews,
  MicroCMSProduct,
  NewsArticle,
} from "@daihuku/shared-types";

export interface Env {
  MICROCMS_SERVICE_DOMAIN: string;
  MICROCMS_API_KEY: string;
}

function toBoothProduct(product: MicroCMSProduct): BoothProduct {
  return {
    id: product.id,
    shop: product.shop[0] ?? "booth",
    title: product.title,
    image: product.image?.url ?? "",
    price: product.price,
    category: product.category ?? "",
    url: product.url,
  };
}

async function getProducts(env: Env): Promise<BoothProduct[]> {
  const res = await fetch(
    `https://${env.MICROCMS_SERVICE_DOMAIN}.microcms.io/api/v1/products?limit=100`,
    { headers: { "X-MICROCMS-API-KEY": env.MICROCMS_API_KEY } },
  ).catch(() => null);

  if (!res || !res.ok) return [];

  const data = (await res.json()) as MicroCMSListResponse<MicroCMSProduct>;
  return data.contents.map(toBoothProduct);
}

function toNewsArticle(news: MicroCMSNews): NewsArticle {
  return {
    id: news.id,
    title: news.title,
    image: news.image?.url ?? "",
    author: news.author?.[0] ?? "",
    type: news.type[0] ?? "お知らせ",
    content: news.content ?? "",
    publishedAt: news.publishedAt,
    revisedAt: news.revisedAt,
  };
}

async function getNews(env: Env): Promise<NewsArticle[]> {
  const res = await fetch(
    `https://${env.MICROCMS_SERVICE_DOMAIN}.microcms.io/api/v1/news?limit=100`,
    { headers: { "X-MICROCMS-API-KEY": env.MICROCMS_API_KEY } },
  ).catch(() => null);

  if (!res || !res.ok) return [];

  const data = (await res.json()) as MicroCMSListResponse<MicroCMSNews>;
  return data.contents.map(toNewsArticle);
}

export default {
  async fetch(request, env, ctx): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/booth/products") {
      const products = await getProducts(env);
      return Response.json({ products });
    }

    if (url.pathname === "/news") {
      const articles = await getNews(env);
      return Response.json({ articles });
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
