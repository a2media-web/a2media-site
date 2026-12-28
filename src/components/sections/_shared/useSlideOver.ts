import { useEffect, type RefObject } from "react";

/**
 * Lifts a section into place as it enters, tied to scroll: 60px lower (30px on
 * phones) when its top edge reaches the bottom of the screen, settled 180px
 * later. Transform is set on the node directly, so there is no per-frame React
 * render. Skipped under reduced motion, and on screens wider
 * than `maxWidth`.
 *
 * The lift is taller than the --a2-edge overlap, so whatever sits above must
 * paint its own colour into the gap (see the box-shadow in Team.module.css).
 */
export function useSlideOver(ref: RefObject<HTMLElement | null>, maxWidth = Infinity) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const phone = window.matchMedia("(max-width: 760px)");
    let raf = 0;
    let y = 0;
    const update = () => {
      raf = 0;
      // Measure from the resting position, not the already-shifted one.
      const top = el.getBoundingClientRect().top - y;
      const p = Math.max(0, Math.min(1, (window.innerHeight - top) / 180));
      const lift = window.innerWidth > maxWidth ? 0 : phone.matches ? 30 : 60;
      y = Math.round(lift * (1 - p) * 100) / 100;
      el.style.transform = y ? `translateY(${y}px)` : "";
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
  }, [ref, maxWidth]);
}
