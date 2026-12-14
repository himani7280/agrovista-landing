import Image from "next/image";
import { promise } from "@/data/data";
import { Accent } from "./Accent";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function Commitment() {
  return (
    <section id="promise" className="scroll-mt-16 sm:scroll-mt-20 bg-[#f6f1e4] text-[#12281b]">
      <div className="mx-auto max-w-7xl px-6 py-8 sm:py-8">
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-(family-name:--font-serif) text-4xl leading-none tracking-tight sm:text-6xl">
              <Accent text={promise.title} className="text-[#d9601f]" />
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[#12281b]/65">{promise.text}</p>
          </div>
        </Reveal>

        <Reveal from="scale" delay={100} className="mt-6">
          <div className="group relative aspect-[16/8] sm:aspect-[16/5] overflow-hidden rounded-[2.5rem] shadow-2xl">
            <Image
              src={promise.image}
              alt={promise.alt}
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover transition duration-[1800ms] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12281b]/60 via-transparent to-transparent" />
            <div className="absolute left-4 top-4 hidden items-center gap-4 rounded-full bg-[#f6f1e4] py-2 pl-2 pr-6 text-[#12281b] shadow-xl sm:left-8 sm:top-8 sm:flex sm:py-3 sm:pl-3 sm:pr-7">
              <span className="grid size-14 place-items-center rounded-full bg-[#d9601f] font-(family-name:--font-serif) text-2xl text-[#f6f1e4]">
                {promise.stat.value}
              </span>
              <span className="text-sm leading-tight">
                {promise.stat.label}
                <span className="block text-[#12281b]/55">{promise.stat.note}</span>
              </span>
            </div>
          </div>
        </Reveal>

        <ul className="relative mx-auto -mt-8 grid max-w-6xl gap-5 px-3 sm:-mt-16 md:grid-cols-3 md:px-8">
          {promise.pillars.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 120} className="h-full">
                <div
                  className={`group h-full rounded-3xl p-5 shadow-xl transition duration-300 hover:-translate-y-2 ${
                    i === 1 ? "bg-[#12281b] text-[#f6f1e4]" : "bg-[#ebe4d1] text-[#12281b]"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`grid size-14 place-items-center rounded-2xl transition duration-300 group-hover:rotate-6 ${
                        i === 1 ? "bg-[#f0883a] text-[#12281b]" : "bg-[#12281b] text-[#f0883a]"
                      }`}
                    >
                      <Icon name={p.icon} className="size-6" />
                    </span>
                    <span className="font-(family-name:--font-serif) text-5xl leading-none text-[#d9601f]/40">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-(family-name:--font-serif) text-3xl leading-none">{p.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${i === 1 ? "text-[#f6f1e4]/70" : "text-[#12281b]/65"}`}>
                    {p.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
