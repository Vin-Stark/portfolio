/** Pill used for tech stacks and skills. */
export function Tag({ children }: { children: string }) {
  return (
    <span className="rounded-full bg-chip px-3 py-[5px] text-xs text-muted">
      {children}
    </span>
  );
}
