"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

type EntranceProps = {
  children: ReactNode;
  as?: "div" | "span";
  delay?: number;
  hidden?: string;
  duration?: string;
  className?: string;
  style?: CSSProperties;
};

export function Entrance({
  children,
  as: Tag = "div",
  delay = 0,
  hidden = "translate-y-8 opacity-0",
  duration = "duration-1000",
  className = "",
  style,
}: EntranceProps) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <Tag
      style={{ ...style, transitionDelay: `${delay}ms` }}
      className={`transition ${duration} ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${
        shown ? "translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100" : hidden
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
