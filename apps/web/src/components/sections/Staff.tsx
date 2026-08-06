import Image from "next/image";
import FadeIn from "@/components/FadeIn";

const STAFF = [
  {
    image: "/staff/staff-1.jpg",
    title: "⌚K2(マレーバク)",
    content:
      "福祉業界に限らず、他分野業界の経験も持つランドマーク事業所の統括責任者・所長です。\n「できないことのほうが少ない」と噂されるほど、マルチな才能を持つマレーバク愛好家です。話の引き出しも多く、利用者さんやスタッフからとても頼りにされています。",
  },
  {
    image: "/staff/staff-2.jpg",
    title: "⚾I.I",
    content:
      "サービス管理責任者I.Iです。\n特別養護老人ホームや入所施設、自立訓練、就労移行や就労継続支援B型等に勤務経験があり、福祉業界に長年携わっています。利用者の皆さんが毎日楽しく通えるようお手伝いをさせていただきます。",
  },
  {
    image: "/staff/staff-3.jpg",
    title: "🍣ドローイングウォンバット(SSKY)",
    content:
      "ドローイングウォンバットことSSKYです。生活支援員です。\n絵を描くことが大好きで、寝ても覚めてもペンを握る生活を送っています。利用者さんの日々の生活や創作がより素敵なものになるように、精一杯サポートさせていただきます！",
  },
  {
    image: "/staff/staff-4.jpg",
    title: "😝2ndペンギン",
    content:
      "2ndペンギンです。職業指導員として、イラストやデザインを中心に利用者さんのサポートを担当しています。\n事業所内ではいつでもハキハキ元気いっぱいに、毎日笑顔で皆さまと交流しております。絵を描くことの楽しさを、たくさんの人に知っていただけるように頑張ります！",
  },
  {
    image: "/staff/staff-5.jpg",
    title: "🍺EVA",
    content:
      "元技術者であり、生活支援員をしております。\n利用者さんの支援やサポートをすることもあれば、事務作業を行うこともあります。メンタルカウンセラー、上級心理カウンセラーの資格持ちで、現在他の資格も勉強中です。",
  },
  {
    image: "/staff/staff-6.jpg",
    title: "🎀ねむ子",
    content:
      "目標工賃達成指導員のねむ子です！\n可愛いものが大好きです。イラストとハンドメイド制作も好きです！みなさんと一緒に、ハンドメイドの色々な作品を完成させていけたら嬉しいです！",
  },
  {
    image: "/staff/staff-7.jpg",
    title: "🎮MIYA",
    content:
      "職業指導員のMIYAです。\n当事業所のビューティー担当として人に少しでも良い印象を持ってもらえるように、日々努力して自分磨きを欠かさず行っております。ゲームと散歩、イラスト制作が大好きです！",
  },
  {
    image: "/staff/staff-8.jpg",
    title: "🍜うさペン",
    content:
      "いつも物腰穏やかで、優しく利用者さんと接してくれています。事業所の誰からも愛されるマスコットキャラクターです！\n好きな食べ物はラーメンとチョコと麺類です。",
  },
];

export default function Staff() {
  return (
    <section id="staff" className="bg-brand-pink/20 px-4 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
          STAFF
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
          スタッフ紹介
        </h2>
        <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-brand-charcoal/70">
          個性豊かなスタッフが、利用者様お一人おひとりに寄り添いサポートします。
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STAFF.map((staff, i) => (
            <FadeIn key={staff.title} delay={(i % 4) * 120}>
              <div className="h-full overflow-hidden rounded-3xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={staff.image}
                    alt={staff.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-[family-name:var(--font-rounded)] text-base font-bold text-brand-charcoal">
                    {staff.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-brand-charcoal/70">
                    {staff.content}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
