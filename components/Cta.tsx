import Image from "next/image";
import { cta } from "@/data/data";
import { Accent } from "./Accent";
import { JoinForm } from "./JoinForm";
import { Parallax } from "./Parallax";
import { Reveal } from "./Reveal";

export function Cta() {
  return (
    <section id="cta" className="scroll-mt-16 sm:scroll-mt-20 relative isolate overflow-hidden text-center text-[#f6f1e4]">
      <Parallax className="absolute inset-0 -z-20" speed={0.1}>
        <Image src={cta.image} alt="" fill sizes="100vw" className="object-cover" />
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-[#12281b]/85" />

      <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.22em] text-[#f0883a]">{cta.eyebrow}</p>
          <h2 className="mt-6 font-(family-name:--font-serif) text-5xl leading-none tracking-tight sm:text-7xl">
            <Accent text={cta.title} className="text-[#f0883a]" />
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg text-[#f6f1e4]/70">{cta.text}</p>
        </Reveal>
        <Reveal delay={150} from="scale">
          <JoinForm />
        </Reveal>
      </div>
    </section>
  );
}
