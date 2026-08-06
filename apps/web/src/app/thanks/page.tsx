import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "お問い合わせありがとうございます",
  description:
    "お問い合わせを受け付けました。担当者より折り返しご連絡いたします。",
  robots: { index: false, follow: true },
};

export default function ThanksPage() {
  return (
    <section className="flex min-h-[70dvh] items-center bg-brand-pink/20 px-4 py-24">
      <div className="mx-auto w-full max-w-xl text-center">
        <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
          THANK YOU
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
          お問い合わせ
          <br className="sm:hidden" />
          ありがとうございます
        </h1>
        <p className="mt-6 text-base leading-relaxed text-brand-charcoal/70 sm:text-lg">
          お問い合わせを受け付けました。
          <br />
          内容を確認のうえ、担当者より折り返しご連絡いたします。
          <br />
          今しばらくお待ちくださいませ。
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-brand-pink-deep px-8 py-4 font-[family-name:var(--font-rounded)] text-base font-bold text-white shadow-lg transition-transform hover:scale-105 hover:shadow-xl"
          >
            トップページへ戻る
          </Link>
        </div>
      </div>
    </section>
  );
}
