import { useCallback, useContext } from 'react';
import type { MouseEvent } from 'react';
import { TransitionContext } from '../components/ui/transition/TransitionProvider';

export const useInstantUrlTransition = (delay?: number) => {
  const transition = useContext(TransitionContext);

  return useCallback(async (href: string, event: MouseEvent) => {
    event.preventDefault();

    if (window.location.pathname === href) return;

    if (!transition) {
      window.location.assign(href);
      return;
    }

    await transition.navigate(href, delay);
  }, [delay, transition]);
};
