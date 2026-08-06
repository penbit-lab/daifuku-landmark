import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";
import Access from "@/components/sections/Access";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description:
    "就労継続支援B型ランドマークへのお問い合わせ・見学予約はこちら。横浜市中区弁天通、みなとみらい線馬車道駅・地下鉄関内駅からアクセス可能です。",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Contact />
      <Access />
    </>
  );
}
