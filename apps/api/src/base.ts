import type { BoothProduct } from "@daihuku/shared-types";

export const SHOP_URL = "https://daifukumark.base.shop/";
export const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

/**
 * ショップ一覧ページのマークアップ(li.items-grid_itemListLI_*)を解析する。
 * BASEはカテゴリ情報を一覧カードに構造化して出していないため、
 * カテゴリは全商品共通("オリジナルイラスト")として扱う。
 */
export function parseBaseProducts(html: string): BoothProduct[] {
  const products: BoothProduct[] = [];
  const itemPattern =
    /<li class="items-grid_itemListLI[^"]*">([\s\S]*?)<\/li>/g;
  let itemMatch: RegExpExecArray | null;

  while ((itemMatch = itemPattern.exec(html)) !== null) {
    const block = itemMatch[1];

    const urlMatch = block.match(/href="(https:\/\/[^"]*\/items\/\d+)"/);
    const titleMatch = block.match(
      /items-grid_itemTitleText[^"]*">([^<]+)</,
    );
    const priceMatch = block.match(/items-grid_price[^"]*">\s*([^<]+)</);
    const imageMatch = block.match(/<img[^>]*src="([^"]+)"/);

    if (!urlMatch || !titleMatch) continue;

    const idMatch = urlMatch[1].match(/\/items\/(\d+)/);
    if (!idMatch) continue;

    products.push({
      id: idMatch[1],
      shop: "base",
      title: decodeHtmlEntities(titleMatch[1]),
      image: imageMatch ? decodeHtmlEntities(imageMatch[1]) : "",
      price: priceMatch ? decodeHtmlEntities(priceMatch[1]) : "",
      tags: ["オリジナルイラスト"],
      category: "オリジナルイラスト",
      url: urlMatch[1],
    });
  }

  return products;
}
