const VOICES = [
  {
    name: "利用者様 A",
    text: "自分の描いた絵がグッズになって、実際に販売されるのが嬉しいです。少しずつ自信がついてきました。",
  },
  {
    name: "利用者様 B",
    text: "自分のペースで通えるので、無理なく続けられています。スタッフの方が優しく相談に乗ってくれます。",
  },
  {
    name: "ご家族様",
    text: "毎日楽しそうに通っている姿を見て安心しています。得意なことを活かせる場所があってよかったです。",
  },
];

export default function Voice() {
  return (
    <section className="bg-white px-4 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <p className="font-[family-name:var(--font-rounded)] text-sm font-bold tracking-widest text-brand-pink-deep">
          VOICE
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal">
          利用者様の声
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {VOICES.map((voice) => (
            <div
              key={voice.name}
              className="rounded-3xl border border-brand-pink/60 bg-brand-pink/10 p-6"
            >
              <p className="text-sm leading-relaxed text-brand-charcoal/80">
                &ldquo;{voice.text}&rdquo;
              </p>
              <p className="mt-4 text-right text-xs font-bold text-brand-charcoal/60">
                {voice.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
