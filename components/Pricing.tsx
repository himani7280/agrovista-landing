import { pricing, type Plan } from "@/data/data";
import { Accent } from "./Accent";

import { Reveal } from "./Reveal";

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-16 sm:scroll-mt-20 bg-[#ebe4d1] text-[#12281b]">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 className="font-(family-name:--font-serif) text-5xl leading-none tracking-tight sm:text-7xl">
              <Accent text={pricing.title} className="text-[#d9601f]" />
            </h2>
            <p className="max-w-sm text-[#12281b]/70">{pricing.text}</p>
          </div>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
          {(pricing.plans as Plan[]).map((p, i) => (
            <Reveal key={p.name} delay={i * 120} className="h-full">
              <article
                className={`flex h-full flex-col rounded-[2rem] p-8 transition duration-500 hover:-translate-y-2 sm:p-10 ${
                  p.featured
                    ? "bg-[#12281b] text-[#f6f1e4] shadow-2xl lg:-my-4 lg:py-14"
                    : "border border-[#12281b]/15 bg-[#f6f1e4]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-(family-name:--font-serif) text-4xl">{p.name}</h3>
                  {p.featured && (
                    <span className="rounded-full bg-[#f0883a] px-3 py-1 text-xs font-semibold text-[#12281b]">{pricing.popularLabel}</span>
                  )}
                </div>
                <p className={`mt-2 text-sm ${p.featured ? "text-[#f6f1e4]/60" : "text-[#12281b]/60"}`}>{p.blurb}</p>

                <p className="mt-8 flex items-baseline gap-2">
                  <span className="font-(family-name:--font-serif) text-6xl">{p.price}</span>
                  <span className={`text-sm ${p.featured ? "text-[#f6f1e4]/60" : "text-[#12281b]/60"}`}>{p.per}</span>
                </p>

                <ul className="mt-8 flex-1 space-y-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                          p.featured ? "bg-[#f0883a] text-[#12281b]" : "bg-[#d9601f] text-[#f6f1e4]"
                        }`}
                      >
                        <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      </span>
                      <span className={p.featured ? "text-[#f6f1e4]/85" : "text-[#12281b]/80"}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={pricing.ctaHref}
                  className={`mt-10 block rounded-full py-4 text-center font-semibold transition ${
                    p.featured ? "bg-[#f0883a] text-[#12281b] hover:bg-[#f6f1e4]" : "bg-[#12281b] text-[#f6f1e4] hover:bg-[#d9601f]"
                  }`}
                >
                  {p.cta}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
