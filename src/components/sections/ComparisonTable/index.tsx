"use client";

import { useEffect, useRef } from "react";
import styles from "./ComparisonTable.module.css";

const ROLES = [
  { role: "5 Senior Video Editors", cost: "$240,000" },
  { role: "1 Content Strategist", cost: "$48,000" },
  { role: "1 Copywriter", cost: "$42,000" },
  { role: "1 Content Creator", cost: "$36,000" },
  { role: "1 Account Manager", cost: "$40,000" },
  { role: "Equipment, Software & AI", cost: "$30,000" },
];

const IH_FINAL = "$436K+";

export default function ComparisonTable() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const ihRef = useRef<HTMLSpanElement>(null);

  // Part 2 — in-house rows deal in, the in-house total counts up, then the A2
  // total pops. Gated via classList + textContent (not React state) so SSR /
  // no-JS render the finished table with the real $436K+ in the HTML.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = innerRef.current;
    const ih = ihRef.current;
    if (!el || !ih) return;
    el.classList.add(styles.armed);
    ih.textContent = "$0K";
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.disconnect();
          el.classList.remove(styles.armed);
          el.classList.add(styles.run);
          const start = performance.now();
          const dur = 900;
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - (1 - p) * (1 - p);
            const v = Math.round(eased * 436);
            ih.textContent = `$${v}K${p >= 1 ? "+" : ""}`;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          break;
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Part 3 — section rises over Team, tied to scroll. Transform is set on the
  // node directly (no per-frame React render).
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
    >
      <div ref={innerRef} className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.heading}>
            Hire 9 People &amp; Tools. <span style={{ color: "var(--a2-aqua-teal)" }}>Or Just Us.</span>
          </h2>
          <p className={styles.sub}>
            The cost of building this team yourself vs. working with A2 Media.
          </p>
        </div>
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={`${styles.label} ${styles.dim}`}>Building It In-House (6 Months)</div>
            {ROLES.map((r) => (
              <div key={r.role} className={styles.line}>
                <span className={styles.role}>{r.role}</span>
                <span className={styles.cost}>{r.cost}</span>
              </div>
            ))}
            <div className={styles.total}>
              <span className={styles.totalLabel}>6-month cost</span>
              <span ref={ihRef} className={`${styles.totalAmount} ${styles.red}`}>{IH_FINAL}</span>
            </div>
            <div className={styles.note}>Before recruiting, ramp time, and turnover.</div>
          </div>
          <div className={`${styles.card} ${styles.featured}`}>
            <div className={`${styles.label} ${styles.purple}`} style={{ color: "var(--a2-aqua-teal)" }}>Working With A2 Media (6 Months)</div>
            {ROLES.map((r) => (
              <div key={r.role} className={styles.line}>
                <span className={styles.role}>{r.role}</span>
                <span className={`${styles.cost} ${styles.strike}`}>{r.cost}</span>
              </div>
            ))}
            <div className={styles.total}>
              <span className={styles.totalLabel}>6-month cost</span>
              <span className={`${styles.totalAmount} ${styles.green}`}>$90K</span>
            </div>
            <div className={styles.note}>
              No recruiting. No ramp time. <span className={styles.accent} style={{ color: "var(--a2-aqua-teal)" }}>Expertise from Day 1.</span>
            </div>
          </div>
        </div>
        <div className={styles.savings}>
          Save over <strong style={{ color: "var(--a2-aqua-teal)" }}>$346,000</strong>, and start in <strong style={{ color: "var(--a2-aqua-teal)" }}>48 hours</strong>, not 6 months.
        </div>
      </div>
    </section>
  );
}
