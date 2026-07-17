import type { ElementType, ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}

/** Wraps content in a scroll-reveal container. */
export function Reveal({ children, as: Tag = 'div', className }: RevealProps) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
