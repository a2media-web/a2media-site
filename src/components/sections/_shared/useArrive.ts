import { useEffect, type RefObject } from "react";

/**
 * Plays a one-time animation once the visitor has actually arrived at an
 * element: its top edge has scrolled up past the middle of the screen, rather
 * than just peeking in at the bottom.
 *
 * `armed` (the hidden "before" state) goes on at mount and is swapped for
 * `played` on arrival. Classes are set on the node directly so SSR, no-JS and
 * reduced motion all show the finished state.
 */
export function useArrive(
  ref: RefObject<HTMLElement | null>,
  armed: string,
  played: string,
) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    el.classList.add(armed);
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        el.classList.remove(armed);
        el.classList.add(played);
        io.disconnect();
      },
      // Only the top 45% of the screen counts.
      { rootMargin: "0px 0px -55% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, armed, played]);
}
