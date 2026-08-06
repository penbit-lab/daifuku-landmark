import FadeIn from "@/components/FadeIn";

const SERVICES = [
  {
    icon: "🎨",
    title: "イラスト・デザイン制作",
    text: "得意な絵柄やタッチを活かし、オリジナルイラストからグッズ用デザインまで制作します。",
  },
  {
    icon: "🛍️",
    title: "グッズ企画・販売",
    text: "缶バッジ・クリアファイル・Tシャツなど、完成した作品を実際の商品として展開します。",
  },
  {
    icon: "🌱",
    title: "個々のペースに合わせた支援",
    text: "得意分野や体調に合わせて、無理のないペースで創作活動に取り組める環境を整えています。",
  },
];

export default function Service() {
  return (
    <section id="service" className="bg-white px-4 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
          SERVICE
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
          サービス内容
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {SERVICES.map((service, i) => (
            <FadeIn key={service.title} delay={i * 120}>
              <div className="group h-full rounded-3xl bg-brand-pink/40 p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm transition-transform group-hover:scale-110">
                  {service.icon}
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-rounded)] text-xl sm:text-2xl font-bold text-brand-charcoal">
                  {service.title}
                </h3>
                <p className="mt-3 text-base sm:text-lg leading-relaxed text-brand-charcoal/70">
                  {service.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
