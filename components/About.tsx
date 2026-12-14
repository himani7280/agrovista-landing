import Image from "next/image";
import { about } from "@/data/data";
import { Accent } from "./Accent";
import { Reveal } from "./Reveal";
import { ScrollWords, type Part } from "./ScrollWords";

const parts = about.parts as Part[];

const photos = parts.flatMap((p) => (p.kind === "photo" ? [p] : []));
const sentence: Part[] = [
  { kind: "text", text: parts.flatMap((p) => (p.kind === "text" ? [p.text] : [])).join(" ") },
];

const pillars = [
  { n: "01", title: "Read the soil" },
  { n: "02", title: "Watch every row" },
  { n: "03", title: "Sell at true worth" },
];

export function About() {
  const [main, top, bottom] = photos;

  return (
    <section id="about" className="relative isolate scroll-mt-16 overflow-hidden bg-[#1f4a2f] text-[#f6f1e4] sm:scroll-mt-20">
      <div aria-hidden className="absolute -right-32 -top-32 -z-10 size-[28rem] rounded-full bg-[#f0883a]/15 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 -left-32 -z-10 size-[30rem] rounded-full bg-[#12281b]/60 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-8 sm:py-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="mb-3 flex items-center gap-4 text-xs font-medium uppercase tracking-[0.28em] text-[#f0883a]">
              <span className="h-px w-12 bg-[#f0883a]" />
              Who we are
            </p>
            <h2 className="font-(family-name:--font-serif) text-4xl leading-none tracking-tight sm:text-6xl">
              <Accent text={about.title} className="text-[#f0883a]" />
            </h2>
          </Reveal>

          <ScrollWords
            parts={sentence}
            className="mt-4 font-(family-name:--font-serif) text-[clamp(1.3rem,2.4vw,2rem)] leading-[1.25] tracking-tight"
          />

          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {pillars.map((p, i) => (
              <li key={p.n}>
                <Reveal delay={i * 120} className="h-full">
                  <div className="h-full rounded-2xl border border-[#f6f1e4]/15 bg-[#f6f1e4]/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-[#f0883a]/60 hover:bg-[#f6f1e4]/10">
                    <span className="font-(family-name:--font-serif) text-3xl text-[#f0883a]">{p.n}</span>
                    <p className="mt-2 text-sm font-medium leading-snug">{p.title}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        {main && top && bottom && (
          <Reveal from="right" delay={150}>
            <div className="relative mx-auto aspect-[1/1] w-full max-w-sm lg:aspect-[5/6] lg:max-w-sm">
              <div aria-hidden className="absolute inset-4 rotate-3 rounded-[2.5rem] border border-[#f0883a]/50" />
              <div className="absolute inset-x-0 top-0 h-[72%] overflow-hidden rounded-[2.5rem] shadow-2xl ring-4 ring-[#f6f1e4]/10">
                <Image src={main.src} alt={main.alt} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
              </div>
              <div className="absolute -left-3 bottom-0 aspect-square w-[44%] overflow-hidden rounded-3xl shadow-2xl ring-4 ring-[#1f4a2f] sm:-left-6">
                <Image src={top.src} alt={top.alt} fill sizes="25vw" className="object-cover" />
              </div>
              <div className="absolute -right-2 bottom-[8%] aspect-square w-[34%] overflow-hidden rounded-full shadow-2xl ring-4 ring-[#d9601f] sm:-right-5">
                <Image src={bottom.src} alt={bottom.alt} fill sizes="20vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
