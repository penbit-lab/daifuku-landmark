"use client";

import { useState } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

type Status = "idle" | "submitting" | "success" | "error";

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
    <form onSubmit={handleSubmit} className="mx-auto max-w-md space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm">
          お名前
        </label>
        <input id="name" name="name" required className="w-full border p-2" />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm">
          メールアドレス
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full border p-2"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm">
          お問い合わせ内容
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full border p-2"
        />
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="border px-4 py-2"
      >
        送信
      </button>
      {status === "success" && <p>送信しました。</p>}
      {status === "error" && <p>送信に失敗しました。</p>}
    </form>
  );
}
