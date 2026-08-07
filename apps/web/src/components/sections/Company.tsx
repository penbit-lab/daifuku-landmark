const COMPANY_INFO = [
  { label: "社名", value: "大福株式会社" },
  { label: "共同代表", value: "大塚達 / 西澤太一" },
  { label: "事業所名", value: "就労継続支援B型ランドマーク" },
  { label: "定員", value: "20名" },
  { label: "住所", value: "横浜市中区弁天通2-29 森藤ビル301" },
  { label: "電話", value: "045-263-6821" },
  { label: "開所日", value: "2024年2月1日" },
];

export default function Company() {
  return (
    <section id="company" className="bg-brand-yellow/30 px-4 py-24">
      <div className="mx-auto w-full max-w-3xl">
        <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
          COMPANY
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
          会社概要
        </h2>

        <dl className="mt-10 divide-y divide-brand-pink/50 overflow-hidden rounded-3xl border border-brand-pink/50 bg-white shadow-sm">
          {COMPANY_INFO.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1 px-6 py-4 transition-colors hover:bg-brand-pink/10 sm:flex-row sm:items-center sm:gap-6"
            >
              <dt className="w-24 shrink-0 text-base font-bold text-brand-pink-deep sm:text-lg">
                {item.label}
              </dt>
              <dd className="text-base whitespace-nowrap text-brand-charcoal sm:text-lg">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
