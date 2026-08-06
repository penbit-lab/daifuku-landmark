"use client";

import { useState } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "w-full rounded-xl border border-brand-pink/60 bg-white px-4 py-3 text-base text-brand-charcoal outline-none transition-colors focus:border-brand-pink-deep";
const labelClass = "block text-base font-bold text-brand-charcoal";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(formData)),
        headers: { "Content-Type": "application/json" },
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-md space-y-5">
      <div>
        <label htmlFor="name" className={labelClass}>
          お名前 <span className="text-brand-pink-deep">*</span>
        </label>
        <input id="name" name="name" required className={`mt-1 ${inputClass}`} />
      </div>
      <div>
        <label htmlFor="email" className={labelClass}>
          メールアドレス <span className="text-brand-pink-deep">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className={`mt-1 ${inputClass}`}
        />
      </div>
      <div>
        <label htmlFor="phone" className={labelClass}>
          電話番号 <span className="text-brand-pink-deep">*</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          className={`mt-1 ${inputClass}`}
        />
      </div>
      <div>
        <label htmlFor="address" className={labelClass}>
          ご住所 <span className="text-brand-pink-deep">*</span>
        </label>
        <input
          id="address"
          name="address"
          required
          className={`mt-1 ${inputClass}`}
        />
      </div>
      <div>
        <label htmlFor="message" className={labelClass}>
          お問い合わせ内容
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={`mt-1 ${inputClass}`}
        />
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-brand-pink-deep px-6 py-3 text-lg font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {status === "submitting" ? "送信中..." : "送信する"}
      </button>
      {status === "success" && (
        <p className="text-center text-sm font-bold text-brand-pink-deep">
          送信しました。ご連絡ありがとうございます。
        </p>
      )}
      {status === "error" && (
        <p className="text-center text-sm font-bold text-red-500">
          送信に失敗しました。時間をおいて再度お試しください。
        </p>
      )}
    </form>
  );
}
