import { useEffect, type RefObject } from "react";

/** The element's top edge has scrolled up past the middle of the screen. */
const PAST_MIDDLE: IntersectionObserverInit = {
  // Only the top 45% of the screen counts.
  rootMargin: "0px 0px -55% 0px",
};

/** All of the element is on screen, just clear of the bottom edge. The huge
 *  margins count anything above the screen as seen, so an element taller than
 *  the screen, or one the visitor jumped past, still plays, and ignore one that
 *  starts slightly off to the side. */
export const WHOLE_IN_VIEW: IntersectionObserverInit = {
  rootMargin: "100000px 100000px -8% 100000px",
  threshold: 0.95,
};

/**
 * Plays a one-time animation once the visitor has actually arrived at an
 * element, rather than when it is just peeking in at the bottom.
 *
 * `armed` (the hidden "before" state) goes on at mount and is swapped for
 * `played` on arrival. Classes are set on the node directly so SSR, no-JS and
 * reduced motion all show the finished state. `when` must be a constant.
 */
export function useArrive(
  ref: RefObject<HTMLElement | null>,
  armed: string,
  played: string,
  when: IntersectionObserverInit = PAST_MIDDLE,
) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    el.classList.add(armed);
    const io = new IntersectionObserver((entries) => {
      const arrived = entries.some(
        (e) => e.isIntersecting && e.intersectionRatio >= io.thresholds[0],
      );
      if (!arrived) return;
      el.classList.remove(armed);
      el.classList.add(played);
      io.disconnect();
    }, when);
    io.observe(el);
    return () => io.disconnect();
  }, [ref, armed, played, when]);
}
