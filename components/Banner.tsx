import Image from "next/image";
import { banner } from "@/data/data";
import { Accent } from "./Accent";
import { Parallax } from "./Parallax";
import { Reveal } from "./Reveal";

export function Banner() {
  return (
    <section className="relative isolate h-[65svh] min-h-[420px] overflow-hidden">
      <Parallax className="absolute inset-0 -z-10" speed={0.14}>
        <Image
          src={banner.image}
          alt={banner.alt}
          fill
          quality={90}
          sizes="100vw"
          className="object-cover"
        />
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#12281b]/80 via-[#12281b]/20 to-[#12281b]/30" />
      <div className="mx-auto flex h-full max-w-7xl items-end px-6 pb-14 sm:pb-20">
        <Reveal>
          <p className="max-w-4xl font-(family-name:--font-serif) text-[clamp(2.6rem,6.5vw,6rem)] leading-[1] tracking-tight text-[#f6f1e4]">
            <Accent text={banner.text} className="text-[#f0883a]" />
          </p>
        </Reveal>
      </div>
    </section>
  );
}
