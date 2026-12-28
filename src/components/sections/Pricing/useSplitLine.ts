import { useEffect, type RefObject } from "react";

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

/**
 * Draws the line above the pricing cards as it scrolls in: the stem first, then
 * the fork, then the dots where it meets the cards. Each piece starts once its
 * top is 20% up the screen. Styles are set on the nodes directly, so there is
 * no per-frame React render. Without JS or under reduced motion the CSS default
 * (fully drawn) stays.
 */
export function useSplitLine(
  stemRef: RefObject<SVGSVGElement | null>,
  forkRef: RefObject<SVGSVGElement | null>,
) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stem = stemRef.current;
    const fork = forkRef.current;
    if (!stem || !fork) return;
    const progress = (el: SVGSVGElement, distance: number) =>
      clamp01((window.innerHeight * 0.8 - el.getBoundingClientRect().top) / distance);
    // 1.02 rather than 1 hides the round cap at the very start.
    const draw = (el: SVGSVGElement, p: number) =>
      el.querySelectorAll("path").forEach((path) => {
        path.style.strokeDashoffset = String(1.02 * (1 - p));
      });
    let raf = 0;
    const update = () => {
      raf = 0;
      const split = progress(fork, 170);
      draw(stem, progress(stem, 130));
      draw(fork, clamp01(split / 0.9));
      fork.querySelectorAll("circle").forEach((dot) => {
        dot.style.opacity = String(clamp01((split - 0.88) / 0.12));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [stemRef, forkRef]);
}
