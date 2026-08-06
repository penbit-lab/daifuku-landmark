const ACCESS_VIDEOS = [
  {
    id: "eo_CW2kOVbk",
    station: "みなとみらい線 馬車道駅から",
    title: "みなとみらい線馬車道駅からの道案内",
  },
  {
    id: "5Tn9u2jSIys",
    station: "地下鉄 関内駅から その1",
    title: "地下鉄関内駅からの道案内 その1",
  },
  {
    id: "qB0lQLVHc7w",
    station: "地下鉄 関内駅から その2",
    title: "地下鉄関内駅からの道案内 その2",
  },
];

export default function Access() {
  return (
    <section id="access" className="bg-white px-4 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <div className="text-center">
          <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
            ACCESS
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
            アクセス
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-brand-charcoal/70">
            横浜市中区弁天通2-29 森藤ビル301
          </p>
        </div>

        {/* Googleマップ埋め込み */}
        <div className="mt-10 overflow-hidden rounded-3xl shadow-lg">
          <iframe
            title="ランドマークの地図"
            src="https://www.google.com/maps?q=35.4476282,139.6389726(就労継続支援B型事業所+ランドマーク)&z=17&output=embed"
            width="100%"
            height="360"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block w-full"
          />
        </div>

        {/* 駅からの道案内動画 */}
        <div className="mt-12">
          <h3 className="text-center font-[family-name:var(--font-rounded)] text-xl font-black text-brand-charcoal sm:text-2xl">
            駅からの道案内動画
          </h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {ACCESS_VIDEOS.map((video) => (
              <div key={video.id}>
                <p className="mb-3 text-center text-sm font-bold text-brand-pink-deep sm:text-base">
                  {video.station}
                </p>
                <div className="overflow-hidden rounded-3xl bg-black shadow-lg">
                  <div className="aspect-[9/16] w-full">
                    <iframe
                      title={video.title}
                      src={`https://www.youtube.com/embed/${video.id}`}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
