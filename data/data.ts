import siteData from "./siteData.json";

// Root-level site data
export const siteDataJson = siteData;
export const components = siteData.components;

// Template data
export const templateData = siteData.Agri;
export const templateComponents = templateData.templateComponents;
export const agriTemplate = templateComponents["template-1"];
export const sections = templateData.sections;

// Design tokens
export const fonts = templateData.fonts;

// Page layout: which section component renders in which order
export const homePage = agriTemplate.pages.home.components;
export const sharedComponents = agriTemplate.shared;

// Section variants mapping
export const agriContent = {
  hero: sections.Hero.variants.AgriHero1,
  about: sections.About.variants.AgriAbout1,
  services: sections.Services.variants.AgriServices1,
  banner: sections.Banner.variants.AgriBanner1,
  howItWorks: sections.HowItWorks.variants.AgriHowItWorks1,
  promise: sections.Promise.variants.AgriPromise1,
  pricing: sections.Pricing.variants.AgriPricing1,
  gallery: sections.Gallery.variants.AgriGallery1,
  story: sections.Story.variants.AgriStory1,
  faq: sections.Faq.variants.AgriFaq1,
  cta: sections.Cta.variants.AgriCta1,
  contact: sections.Contact.variants.AgriContact1,
};

// Component data exports
export const site = components.site;
export const nav = components.nav;
export const footer = components.footer;
export const hero = agriContent.hero;
export const about = agriContent.about;
export const services = agriContent.services;
export const banner = agriContent.banner;
export const howItWorks = agriContent.howItWorks;
export const promise = agriContent.promise;
export const pricing = agriContent.pricing;
export const gallery = agriContent.gallery;
export const story = agriContent.story;
export const faq = agriContent.faq;
export const cta = agriContent.cta;
export const contact = agriContent.contact;

// Types derived from the JSON
export type Social = (typeof site.socials)[number];
export type NavLink = (typeof nav)[number];
export type Plan = (typeof pricing.plans)[number] & { featured?: boolean };
export type GalleryPhoto = (typeof gallery.photos)[number];
export type AboutPart = (typeof about.parts)[number];

export default siteData;
