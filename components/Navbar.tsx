"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { nav as links, site } from "@/data/data";
import { Entrance } from "./Entrance";

const spyIds = ["about", "work", "how", "pricing", "gallery", "story", "faq", "cta", "contact"] as const;

const hrefForSection = (id: string) => (id === "cta" ? "#faq" : `#${id}`);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#top");
  const locked = useRef(false);
  const unlockTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (locked.current) return;
      const line = window.innerHeight * 0.4;
      let current = "#top";
      for (const id of spyIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = hrefForSection(id);
      }
      setActive(current);
    };
    const unlock = () => {
      locked.current = false;
      window.clearTimeout(unlockTimer.current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", unlock, { passive: true });
    window.addEventListener("touchmove", unlock, { passive: true });
    window.addEventListener("scrollend", unlock);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", unlock);
      window.removeEventListener("touchmove", unlock);
      window.removeEventListener("scrollend", unlock);
      window.clearTimeout(unlockTimer.current);
    };
  }, []);

  const urlReady = useRef(false);

  useEffect(() => {
    if (!urlReady.current) {
      urlReady.current = true;
      return;
    }
    const { pathname, search, hash } = window.location;
    const next = active === "#top" ? `${pathname}${search}` : `${pathname}${search}${active}`;
    if (active === "#top" ? hash !== "" : hash !== active) window.history.replaceState(null, "", next);
  }, [active]);

  const go = (href: string) => {
    setActive(href);
    setOpen(false);
    locked.current = true;
    window.clearTimeout(unlockTimer.current);
    unlockTimer.current = window.setTimeout(() => {
      locked.current = false;
    }, 1500);
  };

  return (
    <header id="top" className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full bg-[#f6f1e4]/95 py-1.5 pl-5 pr-2 text-[#12281b] backdrop-blur-md transition-all duration-500 ${
          scrolled ? "shadow-[0_12px_40px_-12px_rgb(0_0_0/0.45)]" : "shadow-[0_8px_30px_-14px_rgb(0_0_0/0.35)]"
        }`}
      >
        <a href="#top" onClick={() => go("#top")} aria-label={`${site.name}, ${site.tagline}`} className="shrink-0">
          <Image
            src={site.logo}
            alt={`${site.name} — ${site.tagline}`}
            width={2172}
            height={724}
            priority
            className="h-11 w-auto sm:h-12"
          />
        </a>

        <ul className="hidden items-center gap-1 text-[15px] font-medium lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => go(l.href)}
                aria-current={active === l.href ? "true" : undefined}
                className={`rounded-full px-2.5 py-2 transition-colors xl:px-3.5 ${
                  active === l.href ? "bg-[#12281b] text-[#f6f1e4]" : "hover:bg-[#12281b]/8 hover:text-[#d9601f]"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={site.cta.href}
          onClick={() => go(site.cta.href)}
          className={`hidden shrink-0 rounded-full px-6 py-3 text-sm font-semibold text-[#f6f1e4] transition hover:bg-[#12281b] lg:inline-block ${
            active === site.cta.href ? "bg-[#12281b]" : "bg-[#d9601f]"
          }`}
        >
          {site.cta.label}
        </a>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid size-11 place-items-center rounded-full bg-[#12281b] text-[#f6f1e4] lg:hidden"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <Entrance duration="duration-300" hidden="-translate-x-6 opacity-0" className="mr-auto mt-2 w-fit min-w-64 max-w-[85vw] lg:hidden">
        <ul className="max-h-[75svh] overflow-y-auto rounded-3xl bg-[#f6f1e4] p-4 text-[#12281b] shadow-2xl">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => go(l.href)}
                className={`block border-b border-[#12281b]/10 px-2 py-3 font-(family-name:--font-serif) text-3xl ${
                  active === l.href ? "text-[#d9601f]" : ""
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a href={site.cta.href} onClick={() => go(site.cta.href)} className="block rounded-full bg-[#d9601f] py-3.5 text-center font-semibold text-[#f6f1e4]">
              {site.cta.label}
            </a>
          </li>
        </ul>
        </Entrance>
      )}
    </header>
  );
}
