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
  RESEND_API_KEY: string;
}

const CONTACT_NOTIFICATION_TO = "penbitlab@gmail.com";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  address: string;
  message?: string;
}

function isContactPayload(value: unknown): value is ContactPayload {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.name === "string" &&
    v.name.trim() !== "" &&
    typeof v.email === "string" &&
    v.email.trim() !== "" &&
    typeof v.phone === "string" &&
    v.phone.trim() !== "" &&
    typeof v.address === "string" &&
    v.address.trim() !== "" &&
    (v.message === undefined || typeof v.message === "string")
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendContactNotification(
  env: Env,
  payload: ContactPayload,
): Promise<boolean> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "onboarding@resend.dev",
      to: [CONTACT_NOTIFICATION_TO],
      reply_to: payload.email,
      subject: `【ランドマーク】お問い合わせ: ${payload.name}様`,
      html: `
        <p><strong>お名前:</strong> ${escapeHtml(payload.name)}</p>
        <p><strong>メールアドレス:</strong> ${escapeHtml(payload.email)}</p>
        <p><strong>電話番号:</strong> ${escapeHtml(payload.phone)}</p>
        <p><strong>ご住所:</strong> ${escapeHtml(payload.address)}</p>
        <p><strong>お問い合わせ内容:</strong><br>${escapeHtml(payload.message ?? "").replace(/\n/g, "<br>")}</p>
      `,
    }),
  }).catch(() => null);

  return res !== null && res.ok;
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

    if (url.pathname === "/contact" && request.method === "OPTIONS") {
      return new Response(null, { headers: CORS_HEADERS });
    }

    if (url.pathname === "/contact" && request.method === "POST") {
      const body = await request.json().catch(() => null);
      if (!isContactPayload(body)) {
        return Response.json(
          { ok: false, error: "invalid_payload" },
          { status: 400, headers: CORS_HEADERS },
        );
      }

      const sent = await sendContactNotification(env, body);
      if (!sent) {
        return Response.json(
          { ok: false, error: "send_failed" },
          { status: 502, headers: CORS_HEADERS },
        );
      }

      return Response.json({ ok: true }, { headers: CORS_HEADERS });
    }

    return new Response("Not Found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;
