"use client";

/* CloseFaster — Calendar Tear-Off as a sticky "modal" overlay. A 100vh sticky
   calendar pins and the scroll drives the count 60 -> 30 (A2 glow on landing);
   it then FADES OUT via opacity to reveal the real Guide sitting directly
   behind it -> no gap, no division. StickyCurtain technique (no vh-transforms,
   no sticky-on-section-height) so it stays smooth and pins on mobile. */

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Guide from "@/components/sections/Guide";
import styles from "./CloseFaster.module.css";

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const days = (a: number) => Math.round(lerp(60, 30, a));

export default function CloseFaster() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const w = ref.current;
      if (!w) return;
      const r = w.getBoundingClientRect();
      const total = w.offsetHeight - window.innerHeight;
      setP(total > 0 ? clamp01(-r.top / total) : 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const count = range(p, 0.12, 0.38);     // scroll drives the calendar count 60 -> 30
  const calOut = range(p, 0.44, 0.52);    // calendar layer crossfades out
  const callsIn = range(p, 0.48, 0.56);   // "6 calls -> 3" beat crossfades in
  const merge = range(p, 0.56, 0.70);     // the accordion merges 6 nodes down to 3
  const prefixOut = range(p, 0.66, 0.72); // "6 ->" collapses so it reads just "3 calls"
  const fade = range(p, 0.72, 0.97);      // whole sticky fades out to reveal Guide behind
  const opacity = 1 - fade;
  const landed = count >= 0.985 && p < 0.46;
  const callNum = Math.round(lerp(6, 3, merge));
  const preVis = 1 - prefixOut;

  return (
    <section className={styles.section} id="close-faster">
      {/* calendar sticky overlay — pins and fades out (z-index 2, on top) */}
      <div className={styles.pinZone} ref={ref}>
        <div className={styles.calSticky} style={{ opacity }}>
          <div className={styles.stage}>
            {/* calendar layer — crossfades out into the calls beat */}
            <div className={styles.calLayer} style={{ opacity: 1 - calOut }} aria-hidden={calOut > 0.5}>
              <h2 className={styles.heading}>
                Our clients close deals <span className={styles.lilac}>up to</span> <span className={styles.teal}>50% faster.</span>
              </h2>
              <div className={`${styles.cal} ${landed ? styles.landed : ""}`} aria-label={`${days(count)} days to close, down from 60`}>
                <div className={styles.calBase}>
                  <div className={styles.calNum}>{days(count)}</div>
                  <div className={styles.calUnit}>days to close</div>
                </div>
                <div className={styles.calHdr}>Average sales cycle</div>
                {Array.from({ length: 6 }).map((_, i) => {
                  const t = i / 6;
                  const fly = range(count, t, t + 0.34);
                  return (
                    <div key={i} className={styles.calPage} aria-hidden style={{ transform: `perspective(640px) rotateX(${-fly * 118}deg) translateY(${-fly * 48}px)`, opacity: 1 - fly, zIndex: 10 - i }} />
                  );
                })}
              </div>
              <p className={styles.sub}>because their prospects trust them before the first call.</p>
            </div>

            {/* calls beat — 6 touchpoints accordion-merge down to 3 */}
            <div
              className={styles.callsLayer}
              style={{ opacity: callsIn, ["--m"]: merge } as CSSProperties}
              aria-hidden={callsIn < 0.5}
            >
              <h2 className={styles.callsHead}>
                And the path to yes <span className={styles.teal}>gets shorter.</span>
              </h2>
              <div className={styles.timeline} aria-label="Six sales calls merge down to three">
                <div className={`${styles.tnode} ${styles.keep}`}>1</div>
                <div className={`${styles.tnode} ${styles.fuse}`} aria-hidden>2</div>
                <div className={`${styles.tnode} ${styles.keep}`}>2</div>
                <div className={`${styles.tnode} ${styles.fuse}`} aria-hidden>4</div>
                <div className={`${styles.tnode} ${styles.keep}`}>3</div>
                <div className={`${styles.tnode} ${styles.fuse}`} aria-hidden>6</div>
              </div>
              <div className={styles.callsCount}>
                <span className={styles.pre} style={{ opacity: preVis, maxWidth: `${preVis * 2.8}em` }}>
                  {callNum}<span className={styles.arrow}>&rarr;</span>
                </span>
                <span className={styles.teal}>3</span> calls
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Guide sits behind the overlay (z-index 1), pulled up so it's already
          centered in view as the calendar fades -> revealed, no gap */}
      <div className={styles.guideReveal}>
        <Guide />
      </div>
    </section>
  );
}
