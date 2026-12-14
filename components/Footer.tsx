import Image from "next/image";
import { footer, site } from "@/data/data";
import { Icon } from "./Icon";

type FooterLink = { label: string; href: string };

type LinkColumnProps = {
  title: string;
  links: FooterLink[];
};

const LinkColumn = ({ title, links }: LinkColumnProps) => (
  <nav aria-label={title}>
    <p className="text-xs uppercase tracking-[0.2em] text-[#f0883a]">{title}</p>
    <ul className="mt-4 space-y-2.5">
      {links.map((l) => (
        <li key={l.label}>
          <a href={l.href} className="inline-block text-[#f6f1e4]/75 transition hover:translate-x-1 hover:text-[#f0883a]">
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

export function Footer() {
  return (
    <footer className="overflow-hidden bg-[#12281b] text-[#f6f1e4]">
      <div className="mx-auto max-w-7xl px-6 pt-4">
        <div className="grid gap-8 py-7 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.4fr]">
          <div>
            <a href="#top" aria-label={`${site.name}, back to top`} className="inline-block">
              <Image src={site.logoLight} alt={`${site.name} — ${site.tagline}`} width={1200} height={400} className="h-14 w-auto" />
            </a>
            <ul className="mt-4 flex gap-2.5">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-10 place-items-center rounded-full border border-[#f6f1e4]/25 transition duration-300 hover:-translate-y-1 hover:border-[#f0883a] hover:bg-[#f0883a] hover:text-[#12281b]"
                  >
                    <Icon name={s.icon} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:contents">
          {footer.columns.map((col) => (
            <LinkColumn key={col.title} title={col.title} links={col.links} />
          ))}
          </div>

          <address className="not-italic">
            <p className="text-xs uppercase tracking-[0.2em] text-[#f0883a]">{footer.contactTitle}</p>
            <ul className="mt-4 space-y-2.5 text-[#f6f1e4]/75">
              <li className="flex gap-3">
                <Icon name="mail" className="mt-0.5 size-4.5 shrink-0 text-[#f0883a]" />
                <a href={`mailto:${site.email}`} className="transition hover:text-[#f0883a]">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Icon name="phone" className="mt-0.5 size-4.5 shrink-0 text-[#f0883a]" />
                <a href={site.phoneHref} className="transition hover:text-[#f0883a]">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Icon name="pin" className="mt-0.5 size-4.5 shrink-0 text-[#f0883a]" />
                <span>{site.address}</span>
              </li>
            </ul>
          </address>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-[#f6f1e4]/15 py-4 text-sm text-[#f6f1e4]/55">
          <p>
            {site.copyright}{" "}
            <a
              href={site.poweredBy.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#f6f1e4] underline-offset-4 transition hover:text-[#f0883a] hover:underline"
            >
              {site.poweredBy.label}
            </a>
          </p>
          <a
            href="#top"
            aria-label="Back to top"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f0883a] text-[#12281b] transition hover:-translate-y-1 hover:bg-[#f6f1e4]"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
