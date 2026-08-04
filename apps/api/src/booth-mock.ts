import type { BoothProduct } from "@daihuku/shared-types";

/**
 * https://happy-art-store.booth.pm/ から実際に取得した商品データのスナップショット。
 * BOOTH側のCloudflareボット対策(チャレンジページ)によりWorkerからの直接fetchが
 * ブロックされる問題が未解決のため、解消するまでのフォールバックとして使用する。
 */
export const MOCK_BOOTH_PRODUCTS: BoothProduct[] = [
  {
    id: "8667029",
    title: "鏡のアリス",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8667029/b65f1bc7-b4d3-406f-a704-98ad419f28e1_base_resized.jpg",
    price: "¥ 800",
    tags: ["缶バッジ"],
    category: "缶バッジ",
    url: "https://happy-art-store.booth.pm/items/8667029",
  },
  {
    id: "8667023",
    title: "不思議のアリス",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8667023/ff8e37fb-03e0-43d1-bbd2-e9ee90a8d22e_base_resized.jpg",
    price: "¥ 800",
    tags: ["缶バッジ"],
    category: "缶バッジ",
    url: "https://happy-art-store.booth.pm/items/8667023",
  },
  {
    id: "8667017",
    title: "不思議と鏡のアリス",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8667017/c655745b-7bf7-440d-ac81-288990425f3f_base_resized.jpg",
    price: "¥ 1,400",
    tags: ["クリアファイル"],
    category: "クリアファイル",
    url: "https://happy-art-store.booth.pm/items/8667017",
  },
  {
    id: "8590551",
    title: "SPANKY GROOVE",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8590551/03d14f29-8422-4ce7-bb63-e9f4d655c9b4_base_resized.jpg",
    price: "¥ 800",
    tags: ["缶バッジ"],
    category: "缶バッジ",
    url: "https://happy-art-store.booth.pm/items/8590551",
  },
  {
    id: "8590536",
    title: "SPANKY GROOVE",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8590536/d3be9658-471d-4635-b0d7-d88abc0b2bb7_base_resized.jpg",
    price: "¥ 1,400",
    tags: ["クリアファイル"],
    category: "クリアファイル",
    url: "https://happy-art-store.booth.pm/items/8590536",
  },
  {
    id: "8537972",
    title: "シンゾウヤブリ ホワイト",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8537972/d7547e4b-9f7d-4994-9689-78e6b2f8e290_base_resized.jpg",
    price: "¥ 1,400",
    tags: ["クリアファイル"],
    category: "クリアファイル",
    url: "https://happy-art-store.booth.pm/items/8537972",
  },
  {
    id: "8537897",
    title: "シンゾウヤブリ",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8537897/d4c301a2-504b-4864-b412-4a0a151f668c_base_resized.jpg",
    price: "¥ 1,400",
    tags: ["クリアファイル"],
    category: "クリアファイル",
    url: "https://happy-art-store.booth.pm/items/8537897",
  },
  {
    id: "8423395",
    title: "TERRIBLE ANGER negative",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8423395/a4f6e7da-7ce2-480d-be2c-2c1c0057b8fa_base_resized.jpg",
    price: "¥ 1,400",
    tags: ["クリアファイル"],
    category: "クリアファイル",
    url: "https://happy-art-store.booth.pm/items/8423395",
  },
  {
    id: "8423357",
    title: "TERRIBLE ANGER",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8423357/7e0b8d81-9994-460b-a34e-9fe4c2e02fe2_base_resized.jpg",
    price: "¥ 1,400",
    tags: ["クリアファイル"],
    category: "クリアファイル",
    url: "https://happy-art-store.booth.pm/items/8423357",
  },
  {
    id: "8418292",
    title: "にゃおTUBE ネガティブ",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8418292/6539dd91-b327-429f-9db4-49f183ee5d9b_base_resized.jpg",
    price: "¥ 1,400",
    tags: ["クリアファイル"],
    category: "クリアファイル",
    url: "https://happy-art-store.booth.pm/items/8418292",
  },
  {
    id: "8418078",
    title: "にゃおTUBE",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8418078/0764f099-db38-425c-90ff-f4b620b7afa0_base_resized.jpg",
    price: "¥ 1,400",
    tags: ["クリアファイル"],
    category: "クリアファイル",
    url: "https://happy-art-store.booth.pm/items/8418078",
  },
  {
    id: "8417990",
    title: "恋人の日",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8417990/ec51e29a-604e-4483-a8b3-a14f538106b5_base_resized.jpg",
    price: "¥ 1,400",
    tags: ["クリアファイル"],
    category: "クリアファイル",
    url: "https://happy-art-store.booth.pm/items/8417990",
  },
  {
    id: "8124272",
    title: "初期衝動。即、暴動。(ネガ)",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8124272/665c85fe-4a19-46f7-8fe7-4ae4e4d1bb3f_base_resized.jpg",
    price: "¥ 800",
    tags: ["缶バッジ"],
    category: "缶バッジ",
    url: "https://happy-art-store.booth.pm/items/8124272",
  },
  {
    id: "8124264",
    title: "初期衝動。即、暴動。(ネガ)",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8124264/1ea1ec74-1c60-48a7-983d-c382a74997e3_base_resized.jpg",
    price: "¥ 1,400",
    tags: ["クリアファイル"],
    category: "クリアファイル",
    url: "https://happy-art-store.booth.pm/items/8124264",
  },
  {
    id: "8103409",
    title: "初期衝動。即、暴動。",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8103409/eb09a87e-a2f7-4a57-a1a2-45881b88a289_base_resized.jpg",
    price: "¥ 800",
    tags: ["缶バッジ"],
    category: "缶バッジ",
    url: "https://happy-art-store.booth.pm/items/8103409",
  },
  {
    id: "8103398",
    title: "初期衝動。即、暴動。",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8103398/05632cd7-4907-42f1-ac81-ab30114ddd73_base_resized.jpg",
    price: "¥ 1,400",
    tags: ["クリアファイル"],
    category: "クリアファイル",
    url: "https://happy-art-store.booth.pm/items/8103398",
  },
  {
    id: "8078334",
    title: "どるちぇうーの ネガティブ",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8078334/322b06d5-2686-4886-87cd-cb3253a5b9d6_base_resized.jpg",
    price: "¥ 800",
    tags: ["缶バッジ"],
    category: "缶バッジ",
    url: "https://happy-art-store.booth.pm/items/8078334",
  },
  {
    id: "8078311",
    title: "どるちぇうーの ネガティブ",
    image:
      "https://booth.pximg.net/c/300x300_a2_g5/6b6d86c0-d511-4bef-a86b-afa50362072a/i/8078311/f88800d3-d0c0-46cb-abb3-2a7a64cf561a_base_resized.jpg",
    price: "¥ 1,400",
    tags: ["クリアファイル"],
    category: "クリアファイル",
    url: "https://happy-art-store.booth.pm/items/8078311",
  },
];
