import Image from "next/image";
import { hero } from "@/data/data";
import { Counter } from "./Counter";
import { Entrance } from "./Entrance";
import { Parallax } from "./Parallax";

type WordsProps = {
  text: string;
  delay: number;
};

const Words = ({ text, delay }: WordsProps) => {
  let wordIndex = 0;
  return (
    <>
      {text.split("*").flatMap((chunk, chunkIndex) =>
        chunk
          .split(" ")
          .filter(Boolean)
          .map((word) => {
            const i = wordIndex++;
            return (
              <span key={`${chunkIndex}-${i}`} className="mr-[0.22em] inline-block overflow-hidden pb-[0.14em] align-bottom">
                <Entrance
                  as="span"
                  delay={delay + i * 90}
                  duration="duration-[1100ms]"
                  hidden="translate-y-[110%] rotate-[4deg]"
                  className={`inline-block ${chunkIndex % 2 === 1 ? "italic text-[#f0883a]" : ""}`}
                >
                  {word}
                </Entrance>
              </span>
            );
          }),
      )}
    </>
  );
};

const lineDelays = [250, 620];

export function Hero() {
  return (
    <>
    <section id="top" className="relative isolate flex h-svh min-h-[480px] flex-col overflow-hidden bg-[#12281b] text-[#f6f1e4]">
      <Parallax className="absolute inset-0 -z-20" speed={0.08}>
        <Entrance className="absolute inset-0" duration="duration-[24000ms]" hidden="scale-[1.14]">
          <Image
            src={hero.image}
            alt=""
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover"
          />
        </Entrance>
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#12281b]/90 via-[#12281b]/55 to-[#12281b]/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#12281b]/50 via-transparent to-[#12281b]/80" />

      <div className="mx-auto grid w-full max-w-7xl min-h-0 flex-1 items-center gap-12 px-6 pb-6 pt-24 sm:pb-10 sm:pt-28 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <Entrance delay={100}>
            <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.28em] text-[#f0883a]">
              <span className="h-px w-12 bg-[#f0883a]" />
              {hero.eyebrow}
            </p>
          </Entrance>

          <h1 className="mt-5 sm:mt-7 font-(family-name:--font-serif) text-[clamp(2.4rem,6vw,5.6rem)] leading-[0.95] tracking-tight">
            {hero.headline.map((line, i) => (
              <span key={line} className="block">
                <Words text={line} delay={lineDelays[i] ?? 250 + i * 370} />
              </span>
            ))}
          </h1>

          <Entrance delay={1000} className="mt-6 flex flex-wrap items-center gap-5 sm:mt-10">
            <a
              href={hero.cta.href}
              className="group inline-flex items-center gap-3 rounded-full bg-[#d9601f] py-3 pl-8 pr-3 font-semibold text-[#f6f1e4] transition hover:bg-[#f6f1e4] hover:text-[#12281b]"
            >
              {hero.cta.label}
              <span className="grid size-10 place-items-center rounded-full bg-[#f6f1e4] text-[#12281b] transition duration-300 group-hover:translate-x-1 group-hover:-rotate-45">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </Entrance>
        </div>

        <Entrance delay={500} className="relative mx-auto hidden aspect-[3/4] w-full max-w-[20rem] lg:ml-auto lg:mr-8 lg:block">
          <div aria-hidden className="absolute inset-0 -rotate-6 rounded-full bg-[#d9601f]/90" />
          <div aria-hidden className="absolute inset-0 rotate-6 rounded-full border border-[#f0883a]/70" />
          <div className="absolute inset-x-[5%] inset-y-[2%] overflow-hidden rounded-full shadow-2xl ring-4 ring-[#f6f1e4]/15">
            <Image
              src={hero.portrait.image}
              alt={hero.portrait.alt}
              fill
              priority
              sizes="30vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -left-[6%] bottom-[8%] grid aspect-square w-[30%] place-items-center rounded-full bg-[#f6f1e4] shadow-xl">
            <svg viewBox="0 0 120 120" className="absolute inset-0 animate-spin text-[#12281b] [animation-duration:18s] motion-reduce:animate-none" aria-hidden>
              <defs>
                <path id="ring" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text fill="currentColor" fontSize="10.5" letterSpacing="2">
                <textPath href="#ring" textLength="284" lengthAdjust="spacing">
                  {hero.ring}
                </textPath>
              </text>
            </svg>
            <svg viewBox="0 0 24 24" className="size-1/3 text-[#d9601f]" fill="currentColor" aria-hidden>
              <path d="M20 4C11 4 6 8 6 14c0 1.2 0.3 2.3 0.8 3.2C8.5 13 12 10 16 9c-3.5 2-6 5-7.2 9.5 0.9 0.5 2.7 0.5 4.2 0.5 5 0 7-5 7-16Z" />
            </svg>
          </div>
        </Entrance>
      </div>
    </section>
    <section className="bg-[#12281b] text-[#f6f1e4]">
      <Entrance delay={1300}>
      <dl className="border-t border-[#f6f1e4]/20 bg-[#12281b]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#f6f1e4]/15 sm:grid-cols-4">
          {hero.stats.map((s, i) => (
            <div key={s.label[0]} className="px-5 py-3 sm:px-6 sm:py-7">
              <dd className="font-(family-name:--font-serif) text-3xl sm:text-5xl">
                <Counter to={s.to} suffix={s.suffix} decimals={s.decimals} delay={1500 + i * 120} />
              </dd>
              <dt className="mt-1 text-xs uppercase tracking-[0.16em] text-[#f6f1e4]/60">{s.label[0]}<br />{s.label[1]}</dt>
            </div>
          ))}
        </div>
      </dl>
      </Entrance>
    </section>
    </>
  );
}
