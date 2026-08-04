export interface BoothProduct {
  id: string;
  shop: "booth" | "ttrinity" | "base";
  title: string;
  image: string;
  price: string;
  tags: string[];
  category: string;
  url: string;
}
