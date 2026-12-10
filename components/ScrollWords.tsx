"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

export type Part =
  | { kind: "text"; text: string }
  | { kind: "photo"; src: string; alt: string };

type Item = { kind: "word"; word: string } | { kind: "photo"; src: string; alt: string };

type ScrollWordsProps = {
  parts: Part[];
  className?: string;
};

export function ScrollWords({ parts, className = "" }: ScrollWordsProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);

  const items = useMemo<Item[]>(
    () =>
      parts.flatMap((p): Item[] =>
        p.kind === "photo"
          ? [p]
          : p.text
              .split(" ")
              .filter(Boolean)
              .map((word) => ({ kind: "word", word })),
      ),
    [parts],
  );

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (reduced) {
        setLit(items.length);
        return;
      }
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = (window.innerHeight * 0.8 - rect.top) / (rect.height * 0.9);
      setLit(Math.round(Math.min(Math.max(progress, 0), 1) * items.length * 1.05));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items.length]);

  return (
    <p ref={ref} className={className}>
      {items.map((item, i) => {
        const on = i < lit;
        if (item.kind === "photo") {
          return (
            <span
              key={i}
              className={`relative mx-1 inline-block h-[0.8em] w-[1.9em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline transition duration-700 ${
                on ? "scale-100 opacity-100" : "scale-75 opacity-20"
              }`}
            >
              <Image src={item.src} alt={item.alt} fill sizes="200px" className="object-cover" />
            </span>
          );
        }
        return (
          <span key={i} className={`transition-opacity duration-500 ${on ? "opacity-100" : "opacity-20"}`}>
            {item.word}{" "}
          </span>
        );
      })}
    </p>
  );
}
