export type NewsType = "お知らせ" | "コラム";

export interface MicroCMSNews {
  id: string;
  title: string;
  image?: { url: string; height: number; width: number };
  // microCMSのセレクトフィールドは単一選択でも配列で返却される
  author?: string[];
  type: NewsType[];
  content?: string;
  publishedAt: string;
  revisedAt: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  image: string;
  author: string;
  type: NewsType;
  content: string;
  publishedAt: string;
  revisedAt: string;
}

export interface MicroCMSProduct {
  id: string;
  title: string;
  image?: { url: string; height: number; width: number };
  price: string;
  category?: string;
  shop: Array<"booth" | "ttrinity" | "base">;
  url: string;
}

export interface MicroCMSListResponse<T> {
  contents: T[];
  totalCount: number;
  offset: number;
  limit: number;
}
