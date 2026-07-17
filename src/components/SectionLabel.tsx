import type { ReactNode } from 'react';

/** Uppercase section eyebrow with a leading accent tick. */
export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="m-0 flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-faint">
      <span
        aria-hidden="true"
        className="inline-block h-0.5 w-6 rounded-sm bg-accent"
      />
      {children}
    </h2>
  );
}
