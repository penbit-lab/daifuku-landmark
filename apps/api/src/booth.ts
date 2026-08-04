import type { BoothProduct } from "@daihuku/shared-types";

export const SHOP_URL = "https://happy-art-store.booth.pm/";
export const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

interface BoothItemJson {
  id: number;
  name: string;
  price: string;
  category: { name: { ja: string; en: string } };
  thumbnail_image_urls: string[];
  shop_item_url: string;
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

/**
 * ショップTOPページのHTMLに埋め込まれた data-item="{...}" JSON を解析する。
 * BOOTHは商品一覧APIを公開していないため、公開ページのマークアップから
 * 取得する(BOOTHガイドライン改定に基づき、公開商品ページの情報のみ利用)。
 */
export function parseBoothProducts(html: string): BoothProduct[] {
  const products: BoothProduct[] = [];
  const pattern = /data-item="({.*?})"/g;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(html)) !== null) {
    try {
      const raw: BoothItemJson = JSON.parse(decodeHtmlEntities(match[1]));
      products.push({
        id: String(raw.id),
        title: raw.name,
        image: raw.thumbnail_image_urls[0] ?? "",
        price: raw.price,
        tags: [raw.category.name.ja],
        category: raw.category.name.ja,
        url: raw.shop_item_url,
      });
    } catch {
      // 個別アイテムのパース失敗はスキップし、他の商品の取得を継続する
    }
  }

  return products;
}

/**
 * Worker実行環境からの直接fetch。
 * 注意: BOOTH(booth.pm)側のCloudflareボット対策により、Workerのfetch(undici/workerd系
 * クライアントのTLSフィンガープリント)は403でブロックされることが判明している。
 * 解消するまでは呼び出し側でモックデータへのフォールバックを行うこと。
 */
export async function fetchBoothProducts(): Promise<BoothProduct[]> {
  const res = await fetch(SHOP_URL, {
    headers: {
      "User-Agent": USER_AGENT,
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "ja",
    },
  });
  const html = await res.text();
  if (!res.ok) {
    throw new Error(`BOOTH shop fetch failed: ${res.status}`);
  }
  return parseBoothProducts(html);
}

/**
 * タグ/カテゴリでグループ化し、ラウンドロビンで選出する多様化ロジック。
 * 新着順のままだと同じカテゴリの商品ばかり並ぶため。
 */
export function diversify(
  products: BoothProduct[],
  limit = 12,
): BoothProduct[] {
  const groups = new Map<string, BoothProduct[]>();
  for (const product of products) {
    const group = groups.get(product.category) ?? [];
    group.push(product);
    groups.set(product.category, group);
  }

  const queues = Array.from(groups.values());
  const result: BoothProduct[] = [];
  let index = 0;

  while (result.length < limit && queues.some((queue) => queue.length > 0)) {
    const queue = queues[index % queues.length];
    const next = queue.shift();
    if (next) result.push(next);
    index++;
  }

  return result;
}
