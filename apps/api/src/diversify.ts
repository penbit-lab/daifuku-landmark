import type { BoothProduct } from "@daihuku/shared-types";

function roundRobinFlatten(queues: BoothProduct[][]): BoothProduct[] {
  const result: BoothProduct[] = [];
  let index = 0;
  while (queues.some((queue) => queue.length > 0)) {
    const queue = queues[index % queues.length];
    const next = queue.shift();
    if (next) result.push(next);
    index++;
  }
  return result;
}

function groupBy(
  products: BoothProduct[],
  key: (p: BoothProduct) => string,
): BoothProduct[][] {
  const groups = new Map<string, BoothProduct[]>();
  for (const product of products) {
    const groupKey = key(product);
    const group = groups.get(groupKey) ?? [];
    group.push(product);
    groups.set(groupKey, group);
  }
  return Array.from(groups.values());
}

/**
 * まずショップ単位でラウンドロビンし(特定ショップのカテゴリ数が多くても
 * 偏らないように)、各ショップの中ではカテゴリ単位でラウンドロビンする
 * 2段階の多様化ロジック。
 */
export function diversify(
  products: BoothProduct[],
  limit = 12,
): BoothProduct[] {
  const shopQueues = groupBy(products, (p) => p.shop).map((shopItems) =>
    roundRobinFlatten(groupBy(shopItems, (p) => p.category)),
  );

  return roundRobinFlatten(shopQueues).slice(0, limit);
}
