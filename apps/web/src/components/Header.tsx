"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-pink/60 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link
          href="/"
          className="font-[family-name:var(--font-rounded)] text-xl font-bold text-brand-charcoal"
          onClick={() => setIsOpen(false)}
        >
          ランドマーク
        </Link>

        {/* デスクトップ: メニューバー */}
        <nav className="hidden items-center gap-8 text-base font-medium text-brand-charcoal sm:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-brand-pink-deep"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-full bg-brand-pink-deep px-5 py-2 font-[family-name:var(--font-rounded)] text-sm font-bold text-white shadow-sm transition-transform hover:scale-105 hover:shadow-md"
          >
            お問い合わせ
          </Link>
        </nav>

        {/* モバイル: ハンバーガーメニュー */}
        <button
          type="button"
          aria-label="メニュー"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center sm:hidden"
        >
          <span className="flex flex-col gap-1.5">
            <span
              className={`h-0.5 w-6 bg-brand-charcoal transition-transform ${
                isOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-brand-charcoal transition-opacity ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-brand-charcoal transition-transform ${
                isOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* モバイル: 開閉メニュー */}
      {isOpen && (
        <nav className="flex flex-col border-t border-brand-pink/60 bg-white px-4 py-2 text-brand-charcoal sm:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="py-3"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
