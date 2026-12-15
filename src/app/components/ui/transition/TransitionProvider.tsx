'use client';

import React, { createContext, useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { gsap } from 'gsap';
import Transition from './Transition';
import TransitionOverlay from './TransitionOverlay';

type TransitionContextValue = {
  isTransitioning: boolean;
  navigate: (href: string, delay?: number) => Promise<void>;
};

export const TransitionContext = createContext<TransitionContextValue | null>(null);

export default function TransitionProvider({ children }: React.PropsWithChildren) {
  const router = useRouter();
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const isLocked = useRef(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (previousPathname.current === pathname) return;

    const main = document.querySelector('main');
    const overlay = document.querySelector('.transition-overlay');
    const panel = document.querySelector('.transition');

    gsap.killTweensOf([main, overlay, panel]);
    gsap.set(main, { clearProps: 'transform' });
    gsap.set(overlay, { visibility: 'hidden', opacity: 0 });
    gsap.set(panel, {
      display: 'none',
      clearProps: 'transform',
      transform: 'translateY(200%)',
      autoAlpha: 0,
    });

    isLocked.current = false;
    setIsTransitioning(false);
    previousPathname.current = pathname;
  }, [pathname]);

  const navigate = useCallback(async (href: string, delay = 0) => {
    if (isLocked.current || window.location.pathname === href) return;

    isLocked.current = true;
    setIsTransitioning(true);

    if (delay > 0) {
      await new Promise(resolve => window.setTimeout(resolve, delay));
    }

    const main = document.querySelector('main');
    const overlay = document.querySelector('.transition-overlay');
    const panel = document.querySelector('.transition');

    if (!main || !overlay || !panel) {
      isLocked.current = false;
      setIsTransitioning(false);
      router.push(href);
      return;
    }

    gsap.set(overlay, { visibility: 'visible', opacity: 0 });
    gsap.set(panel, {
      display: 'block',
      transform: 'translateY(200%)',
      autoAlpha: 1,
    });

    gsap.timeline({
      onComplete: () => router.push(href),
    })
      .to(main, {
        y: -400,
        duration: 0.7,
        ease: 'power4.out',
      }, 0)
      .to(overlay, {
        opacity: 1,
        duration: 0.7,
        ease: 'power4.out',
      }, 0.3)
      .to(panel, {
        transform: 'translateY(0%)',
        duration: 1,
        ease: 'power4.out',
      }, 0.3);
  }, [router]);

  return (
    <TransitionContext.Provider value={{ isTransitioning, navigate }}>
      <Transition />
      <TransitionOverlay />
      {children}
    </TransitionContext.Provider>
  );
}