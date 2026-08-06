const QA_LIST = [
  {
    q: "絵を描いた経験がなくても利用できますか？",
    a: "はい、経験や画力は問いません。ものづくりに興味がある方であればどなたでも歓迎しています。",
  },
  {
    q: "利用にはどのような手続きが必要ですか？",
    a: "お住まいの自治体で「受給者証」の交付を受ける必要があります。手続きについてもスタッフがサポートします。",
  },
  {
    q: "工賃はどのくらいですか？",
    a: "制作したイラストやグッズの販売実績に応じて工賃をお支払いしています。詳細は面談時にご説明します。",
  },
  {
    q: "見学だけでも可能ですか？",
    a: "もちろん可能です。まずはお気軽にお問い合わせフォームよりご連絡ください。",
  },
];

export default function QA() {
  return (
    <section id="qa" className="bg-white px-4 py-24">
      <div className="mx-auto w-full max-w-3xl">
        <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
          Q&amp;A
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
          よくあるご質問
        </h2>

        <div className="mt-10 space-y-4">
          {QA_LIST.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-brand-pink/50 bg-brand-pink/10 p-5 open:bg-brand-pink/20"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-bold text-brand-charcoal sm:text-lg">
                <span className="flex gap-3">
                  <span className="text-brand-pink-deep">Q</span>
                  {item.q}
                </span>
                <span className="shrink-0 text-brand-pink-deep transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 flex gap-3 text-base sm:text-lg leading-relaxed text-brand-charcoal/70">
                <span className="text-brand-pink-deep">A</span>
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
