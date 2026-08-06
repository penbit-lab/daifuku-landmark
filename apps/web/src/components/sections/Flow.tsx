import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const STEPS = [
  { step: "01", title: "お問い合わせ", text: "電話またはフォームからお気軽にご連絡ください。" },
  { step: "02", title: "見学・体験", text: "施設の見学、活動の体験を通じて雰囲気をご確認いただけます。" },
  { step: "03", title: "ご相談・面談", text: "ご本人・ご家族の希望をお伺いし、利用プランをご相談します。" },
  { step: "04", title: "ご契約・利用開始", text: "受給者証の手続きを経て、ご利用を開始します。" },
];

export default function Flow() {
  return (
    <section id="flow" className="bg-brand-pink/25 px-4 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
          FLOW
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
          ご契約の流れ
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-4">
          {STEPS.map((item, i) => (
            <FadeIn key={item.step} delay={i * 220} className="relative">
              <div className="h-full rounded-3xl border border-brand-pink-deep/20 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                <p className="font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-pink-deep">
                  {item.step}
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-rounded)] text-lg sm:text-xl font-bold text-brand-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-base sm:text-lg leading-relaxed text-brand-charcoal/70">
                  {item.text}
                </p>
              </div>
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-1/2 -right-4 z-10 hidden -translate-y-1/2 text-2xl font-black text-brand-pink-deep sm:block"
                >
                  →
                </span>
              )}
            </FadeIn>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand-pink-deep px-8 py-4 font-[family-name:var(--font-rounded)] text-base font-bold text-white shadow-lg transition-transform hover:scale-105 hover:shadow-xl"
          >
            まずは気軽に相談する
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
