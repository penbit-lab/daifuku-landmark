import Image from "next/image";
import Link from "next/link";
import LayeredText from "@/components/LayeredText";
import PopDots from "@/components/PopDots";

const QUICK_FACTS = ["定員20名", "個別支援計画", "見学・体験随時受付"];

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-dvh flex-col overflow-hidden bg-white px-6 py-16 sm:px-10 sm:py-20">
      {/* パステルピンクの水玉がポップコーンのようにポンポン浮かぶ装飾 */}
      <PopDots />

      {/* 文言: 画像のキャラクター部分と被らない右上に配置し、最大限大きく表示 */}
      <div className="hero-fade-up relative z-20 ml-auto w-full max-w-xs text-right sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl 2xl:max-w-4xl">
        <p className="font-[family-name:var(--font-rounded)] text-xs font-bold tracking-widest text-brand-pink-deep sm:text-sm md:text-base lg:text-lg 2xl:text-2xl">
          <span className="whitespace-nowrap">就労継続支援B型</span>
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-rounded)] text-3xl leading-tight font-black sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl">
          <LayeredText animatedGradient>ランドマーク</LayeredText>
        </h1>

        <p className="mt-8 font-[family-name:var(--font-rounded)] text-lg leading-relaxed font-bold sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-6xl">
          <LayeredText
            layers={[
              { stroke: "0.1em", color: "var(--color-brand-outline-yellow)" },
              { stroke: "0.06em", color: "var(--color-brand-outline-pink)" },
              { stroke: "0.03em", color: "#ffffff" },
            ]}
          >
            また明日も来たいと思える
          </LayeredText>
          <br />
          <LayeredText
            layers={[
              { stroke: "0.1em", color: "var(--color-brand-outline-yellow)" },
              { stroke: "0.06em", color: "var(--color-brand-outline-pink)" },
              { stroke: "0.03em", color: "#ffffff" },
            ]}
          >
            作業所を目指しています
          </LayeredText>
        </p>

        <p className="mt-4 ml-auto max-w-xs text-xs leading-relaxed text-brand-charcoal/70 sm:max-w-md sm:text-sm md:text-base lg:max-w-lg lg:text-lg 2xl:max-w-2xl 2xl:text-2xl">
          あなたの&ldquo;好き&rdquo;と&ldquo;想い&rdquo;をカタチにする。
          イラスト・動画・音楽制作など、次世代エンターテインメントの
          <span className="whitespace-nowrap">就労継続支援B型</span>です。
        </p>

        {/* クイックファクト: 事業所の特徴を一目で伝えるバッジ */}
        <ul className="mt-5 flex flex-wrap justify-end gap-2 sm:mt-6 sm:gap-3">
          {QUICK_FACTS.map((fact) => (
            <li
              key={fact}
              className="rounded-full border border-brand-pink-deep/40 bg-white/80 px-3 py-1.5 text-[10px] font-bold text-brand-ink shadow-sm backdrop-blur sm:px-4 sm:py-2 sm:text-xs lg:text-sm"
            >
              {fact}
            </li>
          ))}
        </ul>

        {/* CTA: お問い合わせへの導線 */}
        <div className="mt-6 flex justify-end sm:mt-8">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand-pink-deep px-6 py-3 font-[family-name:var(--font-rounded)] text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 hover:shadow-xl sm:px-8 sm:py-4 sm:text-base lg:text-lg"
          >
            見学・お問い合わせはこちら
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      {/*
        ヒーロー画像: 左下の端に余白なく配置(この位置合わせは今後変更しない)。
        画像上部には余白(透過に近い背景)があり、キャラクター自体は
        画像の上端から少し下がった位置から始まる。そのため「画像の四角い
        箱」がビューポート上端を多少超えても、キャラクターより上の余白が
        削れるだけで実害はない。よって縦方向の上限は「キャラクターが
        欠けない最大値」(=画面の高さを、上部余白の分だけ割り増しした値)を
        使い、横方向は文字とキャラクターが被らない上限(vw/max-w)で決める。
        この2つの小さい方(min)を採用することで、無駄に控えめにならず
        キャラクターが欠ける場合だけ自動で縮小される。
      */}
      <div className="absolute -bottom-16 -left-6 z-10 aspect-square w-[min(calc(72vw_+_1.5rem),calc(108dvh_+_4rem))] max-w-3xl sm:-bottom-20 sm:-left-10 sm:w-[min(calc(60vw_+_2.5rem),calc(108dvh_+_5rem))] sm:max-w-4xl lg:w-[min(calc(55vw_+_2.5rem),calc(108dvh_+_5rem))] lg:max-w-5xl 2xl:w-[min(calc(64vw_+_2.5rem),calc(108dvh_+_5rem))] 2xl:max-w-6xl">
        <Image
          src="/IMG_0666.PNG"
          alt="利用者様が制作したオリジナルイラスト作品"
          width={800}
          height={800}
          className="h-full w-full rounded-tr-[3rem] object-contain object-left-bottom drop-shadow-xl"
          priority
        />
      </div>

      {/* 下部の装飾バー */}
      <div className="absolute inset-x-0 bottom-0 z-20 h-2 w-full bg-gradient-to-r from-brand-pink-deep via-brand-pink to-brand-yellow" />
    </section>
  );
}
