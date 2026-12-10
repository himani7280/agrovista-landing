import Image from "next/image";
import { howItWorks } from "@/data/data";
import { Accent } from "./Accent";
import { Reveal } from "./Reveal";

export function How() {
  return (
    <section id="how" className="scroll-mt-16 sm:scroll-mt-20 bg-[#ebe4d1] text-[#12281b]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 sm:py-20 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal from="left">
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-bl-3xl rounded-br-[999px] rounded-tl-[999px] rounded-tr-3xl lg:max-w-none">
            <Image
              src={howItWorks.image}
              alt={howItWorks.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 className="font-(family-name:--font-serif) text-5xl leading-none tracking-tight sm:text-7xl">
              <Accent text={howItWorks.title} className="text-[#d9601f]" />
            </h2>
          </Reveal>

          <ol className="mt-10 border-t border-[#12281b]/25">
            {howItWorks.steps.map((s, i) => (
              <li key={s.n}>
                <Reveal delay={i * 120}>
                  <div className="group flex gap-6 border-b border-[#12281b]/25 py-6 transition-colors hover:bg-[#f6f1e4]/60 sm:gap-8 sm:px-3">
                    <span className="font-(family-name:--font-serif) text-5xl leading-none text-[#d9601f]">{s.n}</span>
                    <div>
                      <h3 className="text-xl font-semibold">{s.title}</h3>
                      <p className="mt-1.5 max-w-md leading-relaxed text-[#12281b]/70">{s.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
