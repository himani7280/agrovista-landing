import { faq } from "@/data/data";
import { Accent } from "./Accent";
import { Reveal } from "./Reveal";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 sm:scroll-mt-20 bg-[#f6f1e4] text-[#12281b]">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal from="left">
          <h2 className="font-(family-name:--font-serif) text-5xl leading-none tracking-tight sm:text-7xl">
            <Accent text={faq.title} className="text-[#d9601f]" />
          </h2>
          <p className="mt-6 max-w-sm text-lg text-[#12281b]/70">{faq.text}</p>
          <a href={faq.cta.href} className="mt-8 inline-block rounded-full bg-[#12281b] px-7 py-3.5 font-semibold text-[#f6f1e4] transition hover:bg-[#d9601f]">
            {faq.cta.label}
          </a>
        </Reveal>

        <Reveal delay={120}>
          <div className="border-t border-[#12281b]/20">
            {faq.items.map((f) => (
              <details key={f.q} name="faq" className="group border-b border-[#12281b]/20">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-(family-name:--font-serif) text-2xl transition hover:text-[#d9601f] sm:text-3xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#12281b]/25 transition duration-300 group-open:rotate-45 group-open:border-[#d9601f] group-open:bg-[#d9601f] group-open:text-[#f6f1e4]">
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="max-w-xl pb-7 leading-relaxed text-[#12281b]/70">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
