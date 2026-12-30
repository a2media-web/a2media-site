import { useEffect, useRef, useSyncExternalStore } from "react";
import styles from "./Pricing.module.css";

/* The Pilot price goes up the moment Feb 1 starts in Toronto. The note is gone
   from then on; the $15K itself has to be changed by hand. */
const END = Date.parse("2027-02-01T00:00:00-05:00");
const never = () => () => {};

/** Small green "price is going up" note with an arrow to the price. */
export default function PriceNote() {
  const ref = useRef<HTMLSpanElement>(null);
  const over = useSyncExternalStore(never, () => Date.now() >= END, () => false);

  // Shows once, after the visitor has been in the pricing section for 5 seconds
  // and the price is on screen. Leaving early starts the 5 seconds again. It
  // holds its space from the start. No JS or reduced motion: always visible.
  useEffect(() => {
    const el = ref.current;
    const section = el?.closest("section");
    if (!el || !section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add(styles.noteWaiting);
    let timer = 0;
    let waited = false;
    let onScreen = false;
    const play = () => {
      if (!waited || !onScreen) return;
      el.classList.replace(styles.noteWaiting, styles.notePlaying);
      stop();
    };
    const inSection = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        if (!entry.isIntersecting || waited) return;
        timer = window.setTimeout(() => {
          waited = true;
          play();
        }, 5000);
      },
      { rootMargin: "0px 0px -45% 0px" },
    );
    // Clear of the floating menu at the top and the very bottom edge.
    const inView = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        play();
      },
      { rootMargin: "-70px 0px -5% 0px" },
    );
    const stop = () => {
      window.clearTimeout(timer);
      inSection.disconnect();
      inView.disconnect();
    };
    inSection.observe(section);
    inView.observe(el);
    return stop;
  }, []);

  if (over) return null;
  return (
    <span ref={ref} className={styles.note}>
      <svg viewBox="0 0 60 32" width="60" height="32" aria-hidden="true">
        <path className={styles.noteLine} pathLength={1} d="M58 3C38 0 14 6 6 25" />
        <path className={styles.noteTip} d="M2.500 16L5.500 26.500L15 21.500" />
      </svg>
      <span className={styles.noteText}>
        $17.5K <br />
        starting Feb 1st
      </span>
    </span>
  );
}
