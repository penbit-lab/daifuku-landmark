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
      </div>
    </section>
  );
}
