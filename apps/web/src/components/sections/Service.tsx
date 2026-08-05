const SERVICES = [
  {
    title: "イラスト・デザイン制作",
    text: "得意な絵柄やタッチを活かし、オリジナルイラストからグッズ用デザインまで制作します。",
  },
  {
    title: "グッズ企画・販売",
    text: "缶バッジ・クリアファイル・Tシャツなど、完成した作品を実際の商品として展開します。",
  },
  {
    title: "個々のペースに合わせた支援",
    text: "得意分野や体調に合わせて、無理のないペースで創作活動に取り組める環境を整えています。",
  },
];

export default function Service() {
  return (
    <section className="bg-white px-4 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <p className="font-[family-name:var(--font-rounded)] text-sm font-bold tracking-widest text-brand-pink-deep">
          SERVICE
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal">
          サービス内容
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="rounded-3xl bg-brand-pink/40 p-6 shadow-sm"
            >
              <h3 className="font-[family-name:var(--font-rounded)] text-lg font-bold text-brand-charcoal">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-charcoal/70">
                {service.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
