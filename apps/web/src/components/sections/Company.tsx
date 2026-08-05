const COMPANY_INFO = [
  { label: "社名", value: "大福株式会社" },
  { label: "代表", value: "西澤太一" },
  { label: "事業所名", value: "就労継続支援B型ランドマーク" },
  { label: "定員", value: "20名" },
  { label: "住所", value: "横浜市中区弁天通2-29 森藤ビル301" },
  { label: "電話", value: "045-263-6821" },
  { label: "開所日", value: "2024年2月1日" },
];

export default function Company() {
  return (
    <section className="bg-brand-yellow/30 px-4 py-24">
      <div className="mx-auto w-full max-w-3xl">
        <p className="font-[family-name:var(--font-rounded)] text-sm font-bold tracking-widest text-brand-pink-deep">
          COMPANY
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal">
          会社概要
        </h2>

        <dl className="mt-10 divide-y divide-brand-pink/50 rounded-3xl border border-brand-pink/50 bg-white">
          {COMPANY_INFO.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:gap-6"
            >
              <dt className="w-24 shrink-0 text-sm font-bold text-brand-charcoal/60">
                {item.label}
              </dt>
              <dd className="text-sm text-brand-charcoal">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
