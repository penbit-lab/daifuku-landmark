import Image from "next/image";

const PRESS_LINKS = [
  {
    name: "アニメボックス",
    title:
      "【障害者就労の新時代？！】エンターテインメントに特化した就労継続支援B型事業所。開所1ヶ月で1次募集の定員20名の契約を達成し、二次募集を開始",
    url: "https://animebox.jp/407006/",
    banner: "/media/animebox.png",
  },
];

export default function Media() {
  return (
    <section id="media" className="bg-brand-yellow/40 px-4 py-24">
      <div className="mx-auto w-full max-w-3xl text-center">
        <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
          MEDIA
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
          メディア掲載実績
        </h2>

        <div className="mt-10 inline-flex flex-col items-center rounded-full bg-white px-10 py-6 shadow-sm">
          <p className="font-[family-name:var(--font-rounded)] text-6xl font-black text-brand-pink-deep sm:text-7xl">
            33<span className="text-3xl">社</span>
          </p>
          <p className="mt-1 text-base sm:text-lg text-brand-charcoal/70">
            のメディアに掲載していただきました
          </p>
        </div>

        <ul className="mt-10 space-y-3 text-left">
          {PRESS_LINKS.map((press) => (
            <li
              key={press.url}
              className="rounded-2xl bg-white px-6 py-4 shadow-sm"
            >
              <a
                href={press.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4"
              >
                <Image
                  src={press.banner}
                  alt={press.name}
                  width={299}
                  height={67}
                  className="h-auto w-32 flex-none sm:w-40"
                />
                <span>
                  <p className="text-sm font-bold text-brand-pink-deep">
                    {press.name}
                  </p>
                  <p className="mt-1 text-sm text-brand-charcoal/80 hover:underline sm:text-base">
                    {press.title}
                  </p>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
