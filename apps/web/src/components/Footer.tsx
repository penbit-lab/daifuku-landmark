export default function Footer() {
  return (
    <footer className="border-t border-brand-pink/60 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-brand-charcoal/60">
        <p className="font-[family-name:var(--font-rounded)] font-bold text-brand-charcoal">
          就労継続支援B型 ランドマーク
        </p>
        <p className="mt-2">
          &copy; {new Date().getFullYear()} 大福株式会社
        </p>
      </div>
    </footer>
  );
}
