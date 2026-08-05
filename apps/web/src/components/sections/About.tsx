export default function About() {
  return (
    <section className="bg-brand-yellow/50 px-4 py-24">
      <div className="mx-auto w-full max-w-3xl text-center">
        <p className="font-[family-name:var(--font-rounded)] text-sm font-bold tracking-widest text-brand-pink-deep">
          ABOUT
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal">
          ランドマークとは？
        </h2>

        <p className="mt-8 text-base leading-loose text-brand-charcoal/80">
          「ランドマーク」は、絵を描くことやものづくりが好きな方が集まる
          就労継続支援B型事業所です。イラストやデザインといった創作活動を通じて、
          &ldquo;好き&rdquo;を仕事にする経験を積み、社会とのつながりを育んでいく場所を
          目指しています。一人ひとりの得意なことや興味を大切にしながら、
          スタッフと一緒に無理のないペースで活動できる環境を用意しています。
        </p>
      </div>
    </section>
  );
}
