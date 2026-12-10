import Image from "next/image";
import { story } from "@/data/data";
import { Accent } from "./Accent";
import { Reveal } from "./Reveal";

export function Story() {
  return (
    <section id="story" className="scroll-mt-16 sm:scroll-mt-20 bg-[#d9601f] text-[#f6f1e4]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 sm:py-20 lg:grid-cols-[1fr_1.25fr]">
        <Reveal from="left">
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-3xl lg:max-w-none">
            <Image
              src={story.image}
              alt={story.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={150}>
          <h2 className="font-(family-name:--font-serif) text-5xl leading-none tracking-tight sm:text-7xl"><Accent text={story.title} className="" /></h2>
          <p className="mt-8 text-sm uppercase tracking-[0.22em] text-[#f6f1e4]/70">{story.eyebrow}</p>
          <blockquote className="mt-4 font-(family-name:--font-serif) text-[clamp(2rem,4.4vw,3.8rem)] leading-[1.1] tracking-tight">
            &ldquo;{story.quote}&rdquo;
          </blockquote>
          <p className="mt-8 font-semibold">
            {story.author}
            <span className="font-normal text-[#f6f1e4]/70"> · {story.role}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
