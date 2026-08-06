import Link from "next/link";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-white">
      <div className="h-1.5 w-full bg-gradient-to-r from-brand-pink-deep via-brand-pink to-brand-yellow" />
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-14 sm:flex-row sm:justify-between">
        <div>
          <p className="font-[family-name:var(--font-rounded)] text-xl font-black">
            <span className="whitespace-nowrap">就労継続支援B型</span>{" "}
            ランドマーク
          </p>
          <p className="mt-3 max-w-xs text-base leading-relaxed text-white/60">
            横浜市中区弁天通2-29 森藤ビル301
            <br />
            <span className="whitespace-nowrap">TEL: 045-263-6821</span>
          </p>
        </div>

        <nav className="flex gap-6 text-base font-medium text-white/80">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-brand-pink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/50">
        &copy; {new Date().getFullYear()} 大福株式会社
      </div>
    </footer>
  );
}
