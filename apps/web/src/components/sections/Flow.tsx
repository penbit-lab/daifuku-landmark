const STEPS = [
  { step: "01", title: "お問い合わせ", text: "電話またはフォームからお気軽にご連絡ください。" },
  { step: "02", title: "見学・体験", text: "施設の見学、活動の体験を通じて雰囲気をご確認いただけます。" },
  { step: "03", title: "ご相談・面談", text: "ご本人・ご家族の希望をお伺いし、利用プランをご相談します。" },
  { step: "04", title: "ご契約・利用開始", text: "受給者証の手続きを経て、ご利用を開始します。" },
];

export default function Flow() {
  return (
    <section className="bg-brand-pink/25 px-4 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <p className="font-[family-name:var(--font-rounded)] text-sm font-bold tracking-widest text-brand-pink-deep">
          FLOW
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal">
          ご契約の流れ
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-4">
          {STEPS.map((item) => (
            <div key={item.step} className="rounded-3xl bg-white p-6 shadow-sm">
              <p className="font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-pink-deep">
                {item.step}
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-rounded)] text-base font-bold text-brand-charcoal">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/70">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
