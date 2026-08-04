import type { BoothProduct } from "@daihuku/shared-types";

export const SHOP_URL = "https://www.ttrinity.jp/shop/happy-art-store/";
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
 * ショップ一覧ページのマークアップ(section.product__list__item)を解析する。
 * tTrinityはBOOTHと違いJSONを埋め込んでいないため、DOM構造から直接抽出する。
 */
export function parseTtrinityProducts(html: string): BoothProduct[] {
  const products: BoothProduct[] = [];
  const itemPattern =
    /<section class="product__list__item">([\s\S]*?)<\/section>/g;
  let itemMatch: RegExpExecArray | null;

  while ((itemMatch = itemPattern.exec(html)) !== null) {
    const block = itemMatch[1];

    const idMatch = block.match(/\/product\/(\d+)/);
    const titleMatch = block.match(
      /product__list__item__ttl[^"]*">([^<]+)</,
    );
    const categoryMatch = block.match(
      /product__list__item__base">([^<\n]+)/,
    );
    const priceMatch = block.match(
      /product__list__item__price__main[^"]*"><b>([\d,]+)<\/b>/,
    );
    const imageMatch =
      block.match(/data-echo="([^"]+)"/) ?? block.match(/<img[^>]*src="([^"]+)"/);

    if (!idMatch || !titleMatch) continue;

    const category = categoryMatch
      ? decodeHtmlEntities(categoryMatch[1])
      : "その他";

    products.push({
      id: idMatch[1],
      shop: "ttrinity",
      title: decodeHtmlEntities(titleMatch[1]),
      image: imageMatch ? imageMatch[1] : "",
      price: priceMatch ? `¥${priceMatch[1]}` : "",
      tags: [category],
      category,
      url: `https://www.ttrinity.jp/product/${idMatch[1]}`,
    });
  }

  return products;
}
