"use client";

import { useState, type FormEvent } from "react";
import { contact } from "@/data/data";

const { form } = contact;
const interests = form.interests;

const inputClass =
  "w-full rounded-xl border border-[#12281b]/15 bg-[#ebe4d1]/60 px-4 py-3 text-[#12281b] outline-none transition placeholder:text-[#12281b]/35 focus:border-[#d9601f] focus:bg-[#f6f1e4] focus:ring-4 focus:ring-[#d9601f]/15";

export function ContactForm() {
  const [interest, setInterest] = useState(interests[0]);
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="relative lg:rotate-[1.5deg] lg:transition-transform lg:duration-500 lg:hover:rotate-0">
      <span className="absolute -top-3.5 left-6 z-10 rounded-full bg-[#d9601f] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f6f1e4] shadow-lg">
        {form.badge}
      </span>

      {sent ? (
        <div className="grid min-h-[340px] place-items-center rounded-[1.75rem] bg-[#f6f1e4] p-8 text-center text-[#12281b] shadow-2xl">
          <div>
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#d9601f] text-[#f6f1e4]">
              <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12l5 5 9-10" />
              </svg>
            </span>
            <h3 className="mt-5 font-(family-name:--font-serif) text-4xl">{form.thanksTitle}</h3>
            <p className="mx-auto mt-2 max-w-[16rem] text-sm text-[#12281b]/70">
              {form.thanksText}
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-6 text-sm font-semibold underline underline-offset-4 transition hover:text-[#d9601f]"
            >
              {form.again}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="rounded-[1.75rem] bg-[#f6f1e4] p-6 pt-9 text-[#12281b] shadow-2xl">
          <div className="space-y-3">
            <label htmlFor="name" className="sr-only">
              {form.nameLabel}
            </label>
            <input id="name" name="name" required autoComplete="name" placeholder={form.namePlaceholder} className={inputClass} />

            <label htmlFor="phone" className="sr-only">
              {form.phoneLabel}
            </label>
            <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder={form.phonePlaceholder} className={inputClass} />
          </div>

          <fieldset className="mt-5">
            <legend className="mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#12281b]/55">{form.interestLabel}</legend>
            <div className="flex flex-wrap gap-2">
              {interests.map((i) => (
                <label key={i} className="cursor-pointer">
                  <input
                    type="radio"
                    name="interest"
                    value={i}
                    checked={interest === i}
                    onChange={() => setInterest(i)}
                    className="peer sr-only"
                  />
                  <span className="block rounded-full border border-[#12281b]/20 px-4 py-1.5 text-sm font-medium transition hover:border-[#d9601f] peer-checked:border-[#d9601f] peer-checked:bg-[#d9601f] peer-checked:text-[#f6f1e4] peer-focus-visible:ring-4 peer-focus-visible:ring-[#d9601f]/25">
                    {i}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <button
            type="submit"
            className="group mt-6 flex w-full items-center justify-between rounded-full bg-[#12281b] py-2 pl-7 pr-2 font-semibold text-[#f6f1e4] transition hover:bg-[#d9601f]"
          >
            {form.submit}
            <span className="grid size-11 place-items-center rounded-full bg-[#f0883a] text-[#12281b] transition duration-300 group-hover:-rotate-45">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </button>
        </form>
      )}
    </div>
  );
}
