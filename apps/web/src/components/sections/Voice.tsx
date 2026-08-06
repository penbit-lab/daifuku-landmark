import FadeIn from "@/components/FadeIn";

const VOICES = [
  {
    name: "利用者様 A",
    emoji: "🎨",
    text: "自分の描いた絵がグッズになって、実際に販売されるのが嬉しいです。少しずつ自信がついてきました。",
  },
  {
    name: "利用者様 B",
    emoji: "😊",
    text: "自分のペースで通えるので、無理なく続けられています。スタッフの方が優しく相談に乗ってくれます。",
  },
  {
    name: "ご家族様",
    emoji: "🏡",
    text: "毎日楽しそうに通っている姿を見て安心しています。得意なことを活かせる場所があってよかったです。",
  },
];

export default function Voice() {
  return (
    <section id="voice" className="bg-white px-4 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
          VOICE
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
          利用者様の声
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {VOICES.map((voice, i) => (
            <FadeIn key={voice.name} delay={i * 120}>
              <div className="relative h-full rounded-3xl border border-brand-pink/60 bg-brand-pink/10 p-6 pt-8 shadow-sm transition-shadow hover:shadow-md">
                <span
                  aria-hidden
                  className="absolute -top-4 left-6 font-[family-name:var(--font-rounded)] text-5xl leading-none text-brand-pink-deep/40"
                >
                  &ldquo;
                </span>
                <p className="text-base sm:text-lg leading-relaxed text-brand-charcoal/80">
                  {voice.text}
                </p>
                <div className="mt-5 flex items-center justify-end gap-2">
                  <p className="text-xs font-bold text-brand-charcoal/60">
                    {voice.name}
                  </p>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-base shadow-sm">
                    {voice.emoji}
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
