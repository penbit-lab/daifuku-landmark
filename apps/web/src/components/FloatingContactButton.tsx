"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function FloatingContactButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Link
      href="/contact"
      aria-hidden={!visible}
      className={`fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-brand-pink-deep px-5 py-3 font-[family-name:var(--font-rounded)] text-sm font-bold text-white shadow-xl transition-all hover:scale-105 sm:right-6 sm:bottom-6 sm:px-6 sm:py-4 sm:text-base ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5 shrink-0"
      >
        <path
          d="M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v9A2.5 2.5 0 0 1 18.5 17H9l-4.5 4V17h-.02A2.5 2.5 0 0 1 3 14.5v-9Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
      お問い合わせ
    </Link>
  );
}
