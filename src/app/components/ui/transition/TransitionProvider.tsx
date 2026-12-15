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
  const transitionLocked = useRef(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const resetTransition = useCallback(() => {
    const mainElement = document.querySelector('main');
    const overlayElement = document.querySelector('.transition-overlay');
    const transitionElement = document.querySelector('.transition');

    gsap.killTweensOf([mainElement, overlayElement, transitionElement]);
    gsap.set(mainElement, { y: '0px' });

    if (transitionElement) {
      gsap.timeline({
        onComplete: () => {
          gsap.set(transitionElement, { display: 'none', y: '-100%' });
        },
      })
        .set(transitionElement, { display: 'block', y: '0%' })
        .to(transitionElement, {
          y: '-100%',
          ease: 'power4.inOut',
          duration: 1,
        }, 0)
        .to(overlayElement, {
          opacity: 0,
          ease: 'power4.out',
          duration: 0.5,
          onComplete: () => {
            gsap.set(overlayElement, { visibility: 'hidden' });
          },
        }, 0);
    } else {
      gsap.set(overlayElement, { opacity: 0, visibility: 'hidden' });
    }
  }, []);

  useEffect(() => {
    if (previousPathname.current !== pathname) {
      resetTransition();
      transitionLocked.current = false;
      setIsTransitioning(false);
      previousPathname.current = pathname;
    }
  }, [pathname, resetTransition]);

  const navigate = useCallback(async (href: string, delay = 0) => {
    if (transitionLocked.current) return;
    if (window.location.pathname === href) return;

    transitionLocked.current = true;
    setIsTransitioning(true);

    if (delay > 0) {
      await new Promise(resolve => window.setTimeout(resolve, delay));
    }

    const mainElement = document.querySelector('main');
    const overlayElement = document.querySelector('.transition-overlay');
    const transitionElement = document.querySelector('.transition');

    if (!mainElement || !overlayElement || !transitionElement) {
      transitionLocked.current = false;
      setIsTransitioning(false);
      router.push(href);
      return;
    }

    gsap.timeline({
      onComplete: () => {
        router.push(href);
      },
    })
      .to(mainElement, {
        y: '-400px',
        ease: 'power4.out',
        duration: 0.7,
      }, 0)
      .set(overlayElement, { visibility: 'visible', opacity: 0 }, 0)
      .to(overlayElement, {
        opacity: 1,
        ease: 'power4.out',
        duration: 0.7,
        delay: 0.3,
      }, 0)
      .set(transitionElement, { display: 'block', y: '200%' }, 0)
      .to(transitionElement, {
        y: '0%',
        ease: 'power4.out',
        duration: 1,
        delay: 0.3,
      }, 0);
  }, [router]);

  return (
    <TransitionContext.Provider value={{ isTransitioning, navigate }}>
      <Transition />
      <TransitionOverlay />
      {children}
    </TransitionContext.Provider>
  );
}
