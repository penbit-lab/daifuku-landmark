export default function Media() {
  return (
    <section className="bg-brand-yellow/40 px-4 py-24">
      <div className="mx-auto w-full max-w-3xl text-center">
        <p className="font-[family-name:var(--font-rounded)] text-sm font-bold tracking-widest text-brand-pink-deep">
          MEDIA
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal">
          メディア掲載実績
        </h2>

        <div className="mt-10 inline-flex flex-col items-center rounded-full bg-white px-10 py-6 shadow-sm">
          <p className="font-[family-name:var(--font-rounded)] text-5xl font-black text-brand-pink-deep">
            33<span className="text-2xl">社</span>
          </p>
          <p className="mt-1 text-sm text-brand-charcoal/70">
            のメディアに掲載していただきました
          </p>
        </div>
      </div>
    </section>
  );
}
