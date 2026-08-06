import Image from "next/image";
import FadeIn from "@/components/FadeIn";

const ACTIVITIES = [
  {
    image: "/【1】ミニキャラ_PC基礎.PNG",
    title: "PC基礎",
    text: "タイピングや文書作成、入力作業など、パソコンの基本操作から学べます。",
  },
  {
    image: "/【2】ミニキャラ_WEBメディア運営.PNG",
    title: "WEBメディア運営",
    text: "SNSやブログの更新など、事業所の情報発信をお仕事として担当します。",
  },
  {
    image: "/【3】ミニキャラ_アクセサリー製作.PNG",
    title: "アクセサリー製作",
    text: "ハンドメイドのアクセサリーやグッズを、企画から製作まで手がけます。",
  },
  {
    image: "/【4】ミニキャラ_イラスト制作.PNG",
    title: "イラスト制作",
    text: "アナログ・デジタル(CLIP STUDIO PAINT・液晶タブレット)どちらも対応。未経験の方も職員が丁寧にレクチャーします。",
  },
  {
    image: "/【5】ミニキャラ_アニメーション制作.PNG",
    title: "アニメーション制作",
    text: "描いたイラストを動かすアニメーション制作にも挑戦できます。",
  },
  {
    image: "/【6】ミニキャラ_執筆.PNG",
    title: "執筆",
    text: "ブログ記事やシナリオなど、文章を書くお仕事にも取り組めます。",
  },
  {
    image: "/【7】ミニキャラ_声優入門.PNG",
    title: "声優入門",
    text: "VTuberなどのボイス活動をはじめ、声のお仕事にチャレンジできます。",
  },
  {
    image: "/【8】ミニキャラ_デザイン.PNG",
    title: "デザイン",
    text: "グッズや商品のデザインなど、実際に販売されるものづくりに携わります。",
  },
  {
    image: "/【9】ミニキャラ_動画編集・制作.PNG",
    title: "動画編集・制作",
    text: "YouTube等の動画コンテンツの編集・制作技術を身につけられます。",
  },
];

export default function Activities() {
  return (
    <section id="activities" className="bg-brand-pink/20 px-4 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
          ACTIVITIES
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
          具体的な活動内容
        </h2>
        <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-brand-charcoal/70">
          好きなこと・出来ることをお仕事として実現。イラスト・動画・商品の制作活動から、
          VTuberなどのボイス活動、軽作業やSNS運用まで、幅広いプログラムをご用意しています。
        </p>

        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3">
          {ACTIVITIES.map((activity, i) => (
            <FadeIn key={activity.title} delay={(i % 3) * 130}>
              <div className="flex h-full flex-col items-center rounded-3xl bg-brand-yellow/30 p-5 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="relative h-28 w-28 sm:h-32 sm:w-32">
                  <Image
                    src={activity.image}
                    alt={activity.title}
                    fill
                    sizes="128px"
                    className="object-contain"
                  />
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-rounded)] text-lg sm:text-xl font-bold text-brand-charcoal">
                  {activity.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-brand-charcoal/70">
                  {activity.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
