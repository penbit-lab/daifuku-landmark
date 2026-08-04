export default function Hero() {
  return (
    <section
      className="relative flex min-h-full snap-start flex-col justify-center overflow-hidden px-6 py-16 sm:px-10"
      style={{
        background:
          "linear-gradient(135deg, #cdeee0 0%, #a8d8c9 25%, #f3d9e6 55%, #cfeef2 100%)",
      }}
    >
      {/* 素材待ちの背景プレースホルダー(旧サイトはイラスト背景) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, #ffffff 0, transparent 40%), radial-gradient(circle at 80% 70%, #ffffff 0, transparent 45%)",
        }}
      />

      <div className="relative">
        <p
          className="pop-text -rotate-2 font-[family-name:var(--font-rounded)] text-2xl font-bold leading-none sm:text-3xl"
          style={{ ["--pop-outline" as string]: "#ffffff" }}
        >
          就労継続支援B型
        </p>
        <h1 className="pop-text mt-1 rotate-1 font-[family-name:var(--font-rounded)] text-6xl leading-none font-black sm:text-8xl">
          ランドマーク
        </h1>

        <p
          className="pop-text mt-6 -rotate-1 font-[family-name:var(--font-rounded)] text-2xl font-bold leading-tight sm:text-3xl"
          style={{ ["--pop-outline" as string]: "#ffffff" }}
        >
          あなたの&ldquo;好き&rdquo;と
          <br />
          &ldquo;想い&rdquo;をカタチにする
        </p>
      </div>

      {/* 下部の装飾ストライプ(旧サイトのドット柄+グラデーションバー) */}
      <div className="absolute inset-x-0 bottom-0">
        <div
          className="h-3 w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle, #f9a8c9 1px, transparent 1.5px)",
            backgroundSize: "10px 10px",
          }}
        />
        <div
          className="h-2 w-full"
          style={{
            background: "linear-gradient(90deg, #f76c9b 0%, #4dd9e8 100%)",
          }}
        />
      </div>
    </section>
  );
}
