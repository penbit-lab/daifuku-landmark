import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="bg-brand-pink/30 px-4 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <div className="text-center">
          <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
            CONTACT
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
            お問い合わせ
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-brand-charcoal/70">
            見学・体験のご相談も承っております。お気軽にお問い合わせください。
          </p>
        </div>

        <div className="mt-12 grid gap-8 overflow-hidden rounded-3xl bg-white shadow-lg md:grid-cols-[0.9fr_1.1fr] md:gap-0">
          <div className="bg-brand-pink-deep p-8 text-white sm:p-10">
            <h3 className="font-[family-name:var(--font-rounded)] text-xl font-black">
              まずはお気軽にご連絡ください
            </h3>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-white/90">
              見学・体験のみのご相談も歓迎です。ご本人・ご家族どちらからのお問い合わせもお待ちしております。
            </p>

            <dl className="mt-8 space-y-5 text-sm">
              <div>
                <dt className="font-bold text-white/80">電話</dt>
                <dd className="mt-1">
                  <a
                    href="tel:0452636821"
                    className="text-lg font-black whitespace-nowrap tracking-wide"
                  >
                    045-263-6821
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-bold text-white/80">住所</dt>
                <dd className="mt-1 leading-relaxed">
                  横浜市中区弁天通2-29 森藤ビル301
                </dd>
              </div>
              <div>
                <dt className="font-bold text-white/80">受付時間</dt>
                <dd className="mt-1 leading-relaxed">平日 9:00〜18:00</dd>
              </div>
            </dl>
          </div>

          <div className="p-8 sm:p-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
