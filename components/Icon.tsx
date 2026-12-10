import type { ReactNode } from "react";

type IconProps = {
  name: string;
  className?: string;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const paths: Record<string, (className: string) => ReactNode> = {
  sprout: (c) => (
    <svg viewBox="0 0 24 24" className={c} strokeWidth={1.7} {...stroke}>
      <path d="M12 21V11" />
      <path d="M12 11c0-4 2.5-6 6-6 0 4-2 6-6 6Z" />
      <path d="M12 14c0-3-2-5-5-5 0 3 2 5 5 5Z" />
    </svg>
  ),
  droplet: (c) => (
    <svg viewBox="0 0 24 24" className={c} strokeWidth={1.7} {...stroke}>
      <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />
      <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
    </svg>
  ),
  coin: (c) => (
    <svg viewBox="0 0 24 24" className={c} strokeWidth={1.7} {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 8h6M9 11h6M10 8c3.5 0 3.5 5 0 5l4 3.5" />
    </svg>
  ),
  mail: (c) => (
    <svg viewBox="0 0 24 24" className={c} strokeWidth={1.8} {...stroke}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
  phone: (c) => (
    <svg viewBox="0 0 24 24" className={c} strokeWidth={1.8} {...stroke}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  ),
  pin: (c) => (
    <svg viewBox="0 0 24 24" className={c} strokeWidth={1.8} {...stroke}>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  ),
  instagram: (c) => (
    <svg viewBox="0 0 24 24" className={c} strokeWidth={1.8} {...stroke}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  youtube: (c) => (
    <svg viewBox="0 0 24 24" className={c} strokeWidth={1.8} {...stroke}>
      <path d="M22.5 6.4a2.8 2.8 0 0 0-2-2C18.8 4 12 4 12 4s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 2 2C5.2 20 12 20 12 20s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6Z" />
      <path d="m9.75 15.02 5.75-3.02-5.75-3.02v6.04Z" fill="currentColor" />
    </svg>
  ),
  x: (c) => (
    <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  facebook: (c) => (
    <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden>
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3Z" />
    </svg>
  ),
};

export function Icon({ name, className = "size-5" }: IconProps) {
  const render = paths[name];
  return render ? <>{render(className)}</> : null;
}
