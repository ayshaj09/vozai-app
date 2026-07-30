import { useEffect, useRef, useState } from 'react';

// Fires once when the element first scrolls into the viewport -- used to
// trigger scroll-reveal animations (e.g. feature cards sliding/fading in)
// instead of animating everything on mount regardless of scroll position.
export function useInView({ threshold = 0.2, rootMargin = '0px 0px -80px 0px' } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, inView];
}
