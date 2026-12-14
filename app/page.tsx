import type { ComponentType } from "react";
import { About } from "@/components/About";
import { Banner } from "@/components/Banner";
import { Commitment } from "@/components/Commitment";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { How } from "@/components/How";
import { Pricing } from "@/components/Pricing";
import { Work } from "@/components/Work";
import { homePage } from "@/data/data";

// Variant name (from data/siteData.json) -> React component
const registry: Record<string, ComponentType> = {
  AgriHero1: Hero,
  AgriAbout1: About,
  AgriServices1: Work,
  AgriBanner1: Banner,
  AgriHowItWorks1: How,
  AgriPromise1: Commitment,
  AgriPricing1: Pricing,
  AgriGallery1: Gallery,
  AgriFaq1: Faq,
  AgriContact1: Contact,
};

export default function Home() {
  return (
    <main>
      {homePage.map(({ key, component }) => {
        const Section = registry[component];
        return Section ? <Section key={key} /> : null;
      })}
    </main>
  );
}
