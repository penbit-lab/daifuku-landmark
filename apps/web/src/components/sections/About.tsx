import FadeIn from "@/components/FadeIn";

const POINTS = [
  {
    icon: "💖",
    title: "“好き”を仕事に",
    text: "イラストや創作活動そのものを、工賃につながる仕事へ。",
  },
  {
    icon: "🌤️",
    title: "無理のないペース",
    text: "得意分野や体調に合わせて、自分のペースで通所・活動できます。",
  },
  {
    icon: "🤝",
    title: "個別サポート",
    text: "スタッフが一人ひとりに寄り添い、成長を一緒に見守ります。",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-brand-yellow/50 px-4 py-24">
      <div className="mx-auto w-full max-w-4xl text-center">
        <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
          ABOUT
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
          ランドマークとは？
        </h2>

        <p className="mx-auto mt-8 max-w-3xl text-lg sm:text-xl leading-loose text-brand-charcoal/80">
          「ランドマーク」は、絵を描くことやものづくりが好きな方が集まる
          <span className="whitespace-nowrap">就労継続支援B型</span>
          事業所です。イラストやデザインといった創作活動を通じて、
          &ldquo;好き&rdquo;を仕事にする経験を積み、社会とのつながりを育んでいく場所を
          目指しています。一人ひとりの得意なことや興味を大切にしながら、
          スタッフと一緒に無理のないペースで活動できる環境を用意しています。
        </p>

        <div className="mt-12 grid gap-6 text-left sm:grid-cols-3">
          {POINTS.map((point, i) => (
            <FadeIn key={point.title} delay={i * 120}>
              <div className="h-full rounded-3xl bg-white/80 p-6 shadow-sm ring-1 ring-brand-pink-deep/10">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-pink/50 text-2xl">
                  {point.icon}
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-rounded)] text-lg sm:text-xl font-bold text-brand-charcoal">
                  {point.title}
                </h3>
                <p className="mt-2 text-base sm:text-lg leading-relaxed text-brand-charcoal/70">
                  {point.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
