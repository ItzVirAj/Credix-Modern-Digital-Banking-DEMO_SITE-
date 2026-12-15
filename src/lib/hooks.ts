import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from './gsap';

type SetupFn<T> = (scope: T) => void | (() => void);

/**
 * gsap.context scoped to a container element.
 * Everything tweened inside is reverted on unmount; a cleanup function
 * returned by `setup` runs first (handy for gsap.matchMedia instances).
 */
export function useGsapScope<T extends HTMLElement = HTMLElement>(
  setup: SetupFn<T>,
  deps: unknown[] = [],
) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const scope = ref.current;
    if (!scope) return;

    let cleanup: void | (() => void) = undefined;

    const ctx = gsap.context(() => {
      cleanup = setup(scope);
    }, scope);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);

    return () => {
      window.removeEventListener('load', refresh);
      if (typeof cleanup === 'function') cleanup();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
