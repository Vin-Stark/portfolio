import { useEffect, useRef } from 'react';

const EASE = 'cubic-bezier(0.22,0.61,0.36,1)';

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Scroll-reveal for a single element. Elements that enter the viewport within
 * ~200ms of each other share a batch and animate in with a 90ms stagger —
 * mirroring the original prototype. No-op under prefers-reduced-motion.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    // Only animate elements that start below the fold; anything already in view
    // renders at rest (matches prototype behaviour).
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.9) return;

    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';

    let batch = 0;
    let batchTime = 0;
    let revealTimer: number | undefined;

    const io = new IntersectionObserver(
      (entries) => {
        const now = performance.now();
        if (now - batchTime > 200) {
          batch = 0;
          batchTime = now;
        }
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const delay = batch++ * 90;
          el.style.transition = `opacity 0.9s ${EASE} ${delay}ms, transform 0.9s ${EASE} ${delay}ms`;
          el.style.opacity = '1';
          el.style.transform = 'none';
          io.unobserve(el);
          revealTimer = window.setTimeout(() => {
            el.style.transition = '';
            el.style.transform = '';
          }, 1100 + delay);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    io.observe(el);
    return () => {
      io.disconnect();
      if (revealTimer) window.clearTimeout(revealTimer);
    };
  }, []);

  return ref;
}
