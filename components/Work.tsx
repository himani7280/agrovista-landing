import Image from "next/image";
import { services } from "@/data/data";
import { Accent } from "./Accent";
import { Reveal } from "./Reveal";

export function Work() {
  return (
    <section id="work" className="scroll-mt-16 sm:scroll-mt-20 bg-[#f6f1e4] text-[#12281b]">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 className="font-(family-name:--font-serif) text-5xl leading-none tracking-tight sm:text-7xl">
              <Accent text={services.title} className="text-[#d9601f]" />
            </h2>
            <p className="max-w-sm text-[#12281b]/70">{services.text}</p>
          </div>
        </Reveal>

        <ul className="mt-10 border-t border-[#12281b]/25">
          {services.items.map((s, i) => (
            <li key={s.n}>
              <Reveal delay={i * 60}>
                <article className="group grid cursor-pointer items-center gap-6 border-b border-[#12281b]/25 px-4 py-8 transition-colors duration-500 hover:bg-[#12281b] hover:text-[#f6f1e4] md:grid-cols-[70px_1fr_1.1fr_240px] md:gap-10">
                  <span className="font-(family-name:--font-serif) text-3xl text-[#d9601f] transition group-hover:text-[#f0883a]">{s.n}</span>
                  <h3 className="font-(family-name:--font-serif) text-4xl leading-tight transition-transform duration-500 group-hover:translate-x-3 sm:text-5xl">
                    {s.title}
                  </h3>
                  <p className="max-w-md leading-relaxed text-[#12281b]/75 transition group-hover:text-[#f6f1e4]/75">{s.body}</p>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl transition-all duration-500 group-hover:rotate-2 md:aspect-[4/3] md:group-hover:scale-105">
                    <Image
                      src={s.image}
                      alt={s.alt}
                      fill
                      sizes="(min-width: 768px) 240px, 90vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
