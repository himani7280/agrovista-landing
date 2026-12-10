"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { gallery } from "@/data/data";

const photos = gallery.photos;

export function GalleryGrid() {
  const [open, setOpen] = useState<number | null>(null);
  const isOpen = open !== null;

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: number) => setOpen((i) => (i === null ? null : (i + dir + photos.length) % photos.length)),
    [],
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [isOpen, close, step]);

  const current = open === null ? null : photos[open];

  return (
    <>
      <ul className="grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[190px] md:grid-cols-4 md:gap-4 lg:auto-rows-[230px]">
        {photos.map((p, i) => (
          <li key={p.src} className={p.span}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open photo: ${p.caption}`}
              className="group relative block size-full overflow-hidden rounded-3xl bg-[#12281b]/10 text-left outline-none focus-visible:ring-4 focus-visible:ring-[#d9601f]/50"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                quality={85}
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition duration-[1200ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12281b]/80 via-[#12281b]/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />

              <span className="absolute right-3 top-3 grid size-10 translate-y-1 scale-75 place-items-center rounded-full bg-[#f0883a] text-[#12281b] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </span>

              <span className="absolute inset-x-4 bottom-4 translate-y-2 text-[#f6f1e4] opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f0883a]">{p.tag}</span>
                <span className="mt-1 block font-(family-name:--font-serif) text-2xl leading-tight sm:text-3xl">{p.caption}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current &&
        open !== null &&
        createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          className="fixed inset-0 z-[70] grid place-items-center bg-[#12281b]/95 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <div className="relative h-[66vh] w-[min(92vw,1000px)] overflow-hidden rounded-2xl" onClick={(e) => e.stopPropagation()}>
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              sizes="(min-width: 1024px) 1000px, 92vw"
              className="object-cover"
            />
          </div>

          <div className="mt-5 text-center text-[#f6f1e4]" onClick={(e) => e.stopPropagation()}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f0883a]">{current.tag}</p>
            <p className="mt-1 font-(family-name:--font-serif) text-3xl">{current.caption}</p>
            <p className="mt-1 text-sm text-[#f6f1e4]/50">
              {open + 1} / {photos.length}
            </p>
          </div>

          <button
            type="button"
            onClick={close}
            aria-label="Close gallery"
            className="absolute right-4 top-4 z-10 grid size-12 place-items-center rounded-full bg-[#f6f1e4]/10 text-[#f6f1e4] transition hover:bg-[#f0883a] hover:text-[#12281b]"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          {(["prev", "next"] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              aria-label={dir === "prev" ? "Previous photo" : "Next photo"}
              onClick={(e) => {
                e.stopPropagation();
                step(dir === "prev" ? -1 : 1);
              }}
              className={`absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-[#f6f1e4]/10 text-[#f6f1e4] transition hover:bg-[#f0883a] hover:text-[#12281b] ${
                dir === "prev" ? "left-3 sm:left-6" : "right-3 sm:right-6"
              }`}
            >
              <svg viewBox="0 0 24 24" className={`size-5 ${dir === "prev" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>,
        document.body,
      )}
    </>
  );
}
