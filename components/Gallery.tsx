import { gallery } from "@/data/data";
import { Accent } from "./Accent";
import { GalleryGrid } from "./GalleryGrid";
import { Reveal } from "./Reveal";

export function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-16 sm:scroll-mt-20 bg-[#f6f1e4] text-[#12281b]">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 className="font-(family-name:--font-serif) text-5xl leading-none tracking-tight sm:text-7xl">
              <Accent text={gallery.title} className="text-[#d9601f]" />
            </h2>
            <p className="max-w-sm text-[#12281b]/70">{gallery.text}</p>
          </div>
        </Reveal>

        <Reveal delay={120} className="mt-10">
          <GalleryGrid />
        </Reveal>
      </div>
    </section>
  );
}
