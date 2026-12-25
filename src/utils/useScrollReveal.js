import { useEffect } from 'react';
import { usePrefersReducedMotion } from '@hooks';

export default function useScrollReveal(setup) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

    const observers = new Map();
    const delays = new Map();
    const animations = [];

    function reveal(element, { delay, threshold }) {
      if (!element) return;

      if (!observers.has(threshold)) {
        const observer = new IntersectionObserver(
          entries => {
            for (const entry of entries) {
              if (!entry.isIntersecting || entry.intersectionRatio < threshold) continue;

              observer.unobserve(entry.target);
              animations.push(
                entry.target.animate(
                  [
                    { opacity: 0, translate: '0 20px' },
                    { opacity: 1, translate: '0 0' },
                  ],
                  {
                    duration: 500,
                    delay: delays.get(entry.target),
                    easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
                    fill: 'backwards',
                  },
                ),
              );
            }
          },
          { threshold },
        );
        observers.set(threshold, observer);
      }

      delays.set(element, delay);
      observers.get(threshold).observe(element);
    }

    setup(reveal);
    return () => {
      observers.forEach(observer => observer.disconnect());
      animations.forEach(animation => animation.cancel());
    };
    // Setup reads DOM refs after the route mounts.
  }, [reduced]);
}
