import Image from "next/image";
import { contact, site } from "@/data/data";
import { Accent } from "./Accent";
import { Icon } from "./Icon";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";

const values: Record<string, { value: string; href?: string }> = {
  email: { value: site.email, href: `mailto:${site.email}` },
  phone: { value: site.phone, href: site.phoneHref },
  address: { value: site.address },
};

const icons: Record<string, string> = { email: "mail", phone: "phone", address: "pin" };

const details = contact.details.map((d) => ({ label: d.label, icon: icons[d.type] ?? "mail", ...values[d.type] }));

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

          <div className="relative mt-8 aspect-[16/7] max-w-xl">
            <div aria-hidden className="absolute inset-0 -rotate-2 rounded-[2rem] border border-[#f0883a]/60" />
            <div className="absolute inset-0 overflow-hidden rounded-[2rem] shadow-2xl ring-4 ring-[#f6f1e4]/10">
              <Image src="/images/seedling-hand.webp" alt="A hand holding a young seedling" fill sizes="(min-width: 1024px) 560px, 90vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12281b]/60 via-transparent to-transparent" />
            </div>
            <span className="absolute -bottom-3 right-6 rounded-full bg-[#d9601f] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f6f1e4] shadow-lg">
              We reply within 24 hrs
            </span>
          </div>

          <ul className="relative z-10 mt-4 grid max-w-xl overflow-hidden rounded-3xl bg-[#f6f1e4] text-[#12281b] shadow-2xl sm:-mt-10 sm:ml-6 sm:grid-cols-2">
            {details.map((d, i) => {
              const body = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#12281b] text-[#f0883a] transition duration-300 group-hover:bg-[#d9601f] group-hover:text-[#f6f1e4]">
                    {d.icon === "clock" ? (
                      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    ) : (
                      <Icon name={d.icon} className="size-5" />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d9601f]">{d.label}</span>
                    <span className="mt-0.5 block break-words text-sm font-medium leading-snug">{d.value}</span>
                  </span>
                </>
              );
              const cellClass = `group flex h-full items-center gap-4 p-5 transition duration-300 hover:bg-[#ebe4d1] ${
                i > 0 ? "border-t border-[#12281b]/10" : ""
              } ${i === 1 ? "sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l sm:border-[#12281b]/10" : ""}`;
              return (
                <li key={d.label} className={i === details.length - 1 && details.length % 2 === 1 ? "sm:col-span-2" : undefined}>
                  {d.href ? (
                    <a href={d.href} className={cellClass}>
                      {body}
                    </a>
                  ) : (
                    <div className={cellClass}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>

        </Reveal>

        <Reveal from="right" delay={150}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
