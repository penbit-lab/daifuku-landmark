import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-dvh flex-col justify-center overflow-hidden px-6 py-24 sm:px-10"
      style={{
        background:
          "linear-gradient(135deg, #ffffff 0%, #fdf8c9 45%, #f5e1e2 100%)",
      }}
    >
      {/* 柔らかいブロブ装飾 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, #f5e1e2 0, transparent 35%), radial-gradient(circle at 85% 75%, #fdf8c9 0, transparent 40%), radial-gradient(circle at 75% 15%, #ffffff 0, transparent 30%)",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="font-[family-name:var(--font-rounded)] text-sm font-bold tracking-widest text-brand-pink-deep sm:text-base">
            就労継続支援B型
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-rounded)] text-4xl leading-tight font-black text-brand-charcoal sm:text-6xl">
            ランドマーク
          </h1>

          <p className="mt-8 font-[family-name:var(--font-rounded)] text-xl leading-relaxed font-bold text-brand-charcoal sm:text-2xl">
            また明日も来たいと思える
            <br />
            作業所を目指しています
          </p>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-charcoal/70 sm:text-base">
            あなたの&ldquo;好き&rdquo;と&ldquo;想い&rdquo;をカタチにする。
            イラスト・動画・音楽制作など、次世代エンターテインメントの就労継続支援B型です。
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-white/60 blur-xl" />
          <div className="overflow-hidden rounded-[2rem] border-4 border-white shadow-xl">
            <Image
              src="/IMG_0666.PNG"
              alt="利用者様が制作したオリジナルイラスト作品"
              width={800}
              height={800}
              className="h-auto w-full object-cover"
              priority
            />
          </div>
          <p className="mt-3 text-center text-xs text-brand-charcoal/50">
            利用者様の制作作品より
          </p>
        </div>
      </div>

      {/* 下部の装飾バー */}
      <div className="absolute inset-x-0 bottom-0 h-2 w-full bg-gradient-to-r from-brand-pink-deep via-brand-pink to-brand-yellow" />
    </section>
  );
}
