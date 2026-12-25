"use client";

import { useEffect, useRef } from "react";
import styles from "./SendIt.module.css";

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden>
    <path d="M8 5v14l11-7z" />
  </svg>
);

export default function SendIt() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Part 1 — rep message slides up + "Delivered" fades in, once, on scroll-in.
  // Gated via classList (not React state) so SSR / no-JS render the finished
  // card; only JS that confirms motion is wanted hides-then-animates it.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = cardRef.current;
    if (!el) return;
    el.classList.add(styles.armed);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          el.classList.remove(styles.armed);
          el.classList.add(styles.sent);
          io.disconnect();
          break;
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Part 3 — section rises over ScrubReel, tied to scroll. Transform is set on
  // the node directly (no per-frame React render).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = sectionRef.current;
    if (!el) return;
    const shift = window.matchMedia("(max-width: 760px)").matches ? 30 : 60;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (window.innerHeight - r.top) / 180));
      const y = shift * (1 - p);
      el.style.transform = y > 0.1 ? `translateY(${y.toFixed(2)}px)` : "";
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
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${styles.slideOver}`}
      aria-labelledby="sendit-heading"
    >
      <div className={styles.inner}>
        <h2 id="sendit-heading" className={styles.heading}>
          Just posting doesn&apos;t close deals.
        </h2>
        <p className={styles.sub}>
          Organic social helps people find you.
          <br />
          Sales videos help your reps close deals.
        </p>

        <div className={styles.grid}>
          {/* Organic social */}
          <div className={`${styles.card} ${styles.organic}`}>
            <div className={styles.mockOrganic}>
              <span className={`${styles.bar} ${styles.barWide}`} />
              <div className={styles.postCard}>
                <div className={styles.postHead}>
                  <span className={styles.postAvatar} />
                  <span className={styles.postName}>Your company</span>
                </div>
                <div className={styles.postVideo}>
                  <span className={styles.postPlay}>
                    <PlayIcon />
                  </span>
                </div>
              </div>
              <div className={styles.barRow}>
                <span className={styles.smallAvatar} />
                <span className={`${styles.bar} ${styles.barShort}`} />
              </div>
            </div>
            <div className={styles.cardFoot}>
              <span className={styles.cardTitle}>Organic social</span>
              <span className={styles.cardDesc}>Made to get you noticed.</span>
            </div>
          </div>

          <span className={styles.vs} aria-hidden>
            vs
          </span>

          {/* Sales videos */}
          <div ref={cardRef} className={`${styles.card} ${styles.featured}`}>
            <div className={styles.mockSales}>
              <div className={styles.dmCard}>
                <div className={styles.dmInner}>
                  <div className={styles.dmHead}>
                    <span className={styles.dmAvatar}>R</span>
                    <span className={styles.dmName}>Your rep</span>
                  </div>
                  <p className={styles.dmText}>
                    Here&apos;s a customer story you can share with the team before we all meet on Thursday.
                  </p>
                  <div className={styles.dmVideo}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/sales-video-still.png"
                      alt="A2 Media sales video still"
                      loading="lazy"
                      className={styles.dmThumb}
                    />
                    <span className={styles.dmPlay}>
                      <PlayIcon />
                    </span>
                  </div>
                </div>
                <div className={styles.delivered}>
                  <span className={styles.deliveredTick} aria-hidden>
                    ✓
                  </span>
                  Delivered
                </div>
              </div>
            </div>
            <div className={styles.cardFoot}>
              <span className={styles.cardTitle}>Sales videos</span>
              <span className={`${styles.cardDesc} ${styles.descPurple}`}>Made to move a deal forward.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
