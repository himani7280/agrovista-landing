"use client";

import { useState, type FormEvent } from "react";
import { cta } from "@/data/data";

export function JoinForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <p className="mx-auto mt-12 max-w-xl text-center text-lg text-[#f6f1e4]">
        {cta.form.thanks}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto mt-12 flex max-w-xl flex-col gap-3 sm:flex-row">
      <label htmlFor="cta-email" className="sr-only">
        {cta.form.emailLabel}
      </label>
      <input
        id="cta-email"
        type="email"
        required
        placeholder={cta.form.placeholder}
        className="w-full rounded-full border border-[#f6f1e4]/30 bg-[#f6f1e4]/10 px-7 py-4 text-[#f6f1e4] outline-none backdrop-blur transition placeholder:text-[#f6f1e4]/50 focus:border-[#f0883a] focus:bg-[#f6f1e4]/15"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-[#f0883a] px-8 py-4 font-semibold text-[#12281b] transition hover:scale-105 hover:bg-[#f6f1e4]"
      >
        {cta.form.button}
      </button>
    </form>
  );
}
