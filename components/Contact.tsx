import { contact, site } from "@/data/data";
import { Accent } from "./Accent";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";

const values: Record<string, { value: string; href?: string }> = {
  email: { value: site.email, href: `mailto:${site.email}` },
  phone: { value: site.phone, href: site.phoneHref },
  address: { value: site.address },
  hours: { value: site.hours },
};

const details = contact.details.map((d) => ({ label: d.label, ...values[d.type] }));

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 sm:scroll-mt-20 relative isolate overflow-hidden bg-[#1f4a2f] text-[#f6f1e4]">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[520px] rounded-full border border-[#f6f1e4]/10" />
      <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 -z-10 size-[360px] rounded-full border border-[#f6f1e4]/10" />
      <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-32 -z-10 size-[460px] rounded-full bg-[#12281b]/25" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-14 sm:py-20 lg:grid-cols-[1fr_400px] lg:gap-20">
        <Reveal from="left">
          <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.28em] text-[#f0883a]">
            <span className="h-px w-12 bg-[#f0883a]" />
            {contact.eyebrow}
          </p>
          <h2 className="mt-5 font-(family-name:--font-serif) text-5xl leading-none tracking-tight sm:text-7xl">
            <Accent text={contact.title} className="text-[#f0883a]" />
          </h2>

          <dl className="mt-10 max-w-lg border-t border-[#f6f1e4]/25">
            {details.map((d) => (
              <div key={d.label} className="flex flex-col gap-1 border-b border-[#f6f1e4]/25 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="text-xs uppercase tracking-[0.18em] text-[#f6f1e4]/55">{d.label}</dt>
                <dd className="text-lg sm:text-right">
                  {d.href ? (
                    <a href={d.href} className="transition hover:text-[#f0883a]">
                      {d.value}
                    </a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal from="right" delay={150}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
