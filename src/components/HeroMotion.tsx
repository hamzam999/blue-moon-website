'use client';
import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';

/** Slow scale + light parallax on scroll. MotionConfig reducedMotion="user" disables transforms. */
export function HeroMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const reduce = useReducedMotion();
  return (
    <m.div ref={ref} className="absolute inset-0 -z-10" style={reduce ? undefined : { scale, y }}>
      {children}
    </m.div>
  );
}

export function HeroText({ children }: { children: React.ReactNode }) {
  return (
    <m.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </m.div>
  );
}
