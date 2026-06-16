'use client';

import { useState, useEffect, useRef } from 'react';

export interface RetoStoryState {
  activeBeat: number;
  reducedMotion: boolean;
}

export function useRetoStory(
  wrapperRef: React.RefObject<HTMLElement | null>,
  beatCount: number,
): RetoStoryState {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeBeat, setActiveBeat] = useState(0);
  const tickingRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time SSR-safe read of the media query on mount
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return; // beats are advanced by buttons instead
    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(() => {
        const el = wrapperRef.current;
        if (!el) { tickingRef.current = false; return; }
        const rect = el.getBoundingClientRect();
        const sh = el.offsetHeight - window.innerHeight;
        const prog = Math.max(0, Math.min(0.9999, -rect.top / sh));
        setActiveBeat(Math.min(beatCount - 1, Math.floor(prog * beatCount)));
        tickingRef.current = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [wrapperRef, beatCount, reducedMotion]);

  return { activeBeat, reducedMotion };
}
