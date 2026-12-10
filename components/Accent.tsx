import type { ReactNode } from "react";

type AccentProps = {
  text: string;
  className: string;
};

/** Renders "Our *services*" with the starred part wrapped in an accent <em>. */
export function Accent({ text, className }: AccentProps) {
  const nodes: ReactNode[] = text.split("*").map((chunk, i) =>
    i % 2 === 1 ? (
      <em key={i} className={className}>
        {chunk}
      </em>
    ) : (
      chunk
    ),
  );
  return <>{nodes}</>;
}
