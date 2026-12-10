import { about } from "@/data/data";
import { Accent } from "./Accent";
import { ScrollWords, type Part } from "./ScrollWords";

export function About() {
  return (
    <section id="about" className="scroll-mt-16 sm:scroll-mt-20 bg-[#1f4a2f] text-[#f6f1e4]">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
        <h2 className="mb-10 font-(family-name:--font-serif) text-5xl leading-none tracking-tight sm:text-7xl"><Accent text={about.title} className="text-[#f0883a]" /></h2>
        <ScrollWords parts={about.parts as Part[]} className="font-(family-name:--font-serif) text-[clamp(2.2rem,5.6vw,5rem)] leading-[1.12] tracking-tight" />
      </div>
    </section>
  );
}
