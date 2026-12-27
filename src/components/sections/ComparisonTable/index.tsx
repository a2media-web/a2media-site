"use client";

import { useEffect, useRef } from "react";
import { useArrive, WHOLE_IN_VIEW } from "../_shared/useArrive";
import { useSlideOver } from "../_shared/useSlideOver";
import styles from "./ComparisonTable.module.css";

type Role = { role: string; cost: string };

const ROLES: Role[] = [
  { role: "5 Senior Video Editors", cost: "$240,000" },
  { role: "1 Content Strategist", cost: "$48,000" },
  { role: "1 Copywriter", cost: "$42,000" },
  { role: "1 Content Creator", cost: "$36,000" },
  { role: "1 Account Manager", cost: "$40,000" },
  { role: "Equipment, Software & AI", cost: "$30,000" },
];

const IH_FINAL = "$436K+";

// The role and its in-house cost rise in once the row is on screen. The row
// itself stays put, so the lines and the A2 Media column never move.
function RoleRow({ role, cost }: Role) {
  const ref = useRef<HTMLTableRowElement>(null);
  useArrive(ref, styles.armed, styles.shown, WHOLE_IN_VIEW);

  return (
    <tr ref={ref} className={styles.row}>
      <th scope="row">
        <span className={styles.rise}>{role}</span>
      </th>
      <td className={styles.inHouse}>
        <span className={styles.rise}>{cost}</span>
      </td>
      <td>
        <span className={styles.included}>
          <svg className={styles.check} viewBox="0 0 22 22" aria-hidden="true">
            <circle cx="11" cy="11" r="11" />
            <path d="M6.6 11.4l3 3 5.8-6.2" />
          </svg>
          <span className={styles.includedText}>Included</span>
        </span>
      </td>
    </tr>
  );
}

export default function ComparisonTable() {
  const sectionRef = useRef<HTMLElement>(null);
  const totalRef = useRef<HTMLTableRowElement>(null);
  const ihRef = useRef<HTMLSpanElement>(null);

  // Once the total row is on screen, the in-house total counts up and the A2
  // total pops. Gated via classList + textContent (not React state) so SSR /
  // no-JS render the finished table with the real $436K+ in the HTML.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const row = totalRef.current;
    const ih = ihRef.current;
    if (!row || !ih) return;
    row.classList.add(styles.armed);
    ih.textContent = "$0K";
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      const arrived = entries.some(
        (e) => e.isIntersecting && e.intersectionRatio >= io.thresholds[0],
      );
      if (!arrived) return;
      io.disconnect();
      row.classList.remove(styles.armed);
      row.classList.add(styles.shown);
      const start = performance.now();
      const dur = 900;
      const tick = (now: number) => {
        const p = Math.max(0, Math.min(1, (now - start) / dur));
        const eased = 1 - (1 - p) * (1 - p);
        ih.textContent = p < 1 ? `$${Math.round(eased * 436)}K` : IH_FINAL;
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, WHOLE_IN_VIEW);
    io.observe(row);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      ih.textContent = IH_FINAL;
    };
  }, []);

  // Section rises over Team, tied to scroll.
  useSlideOver(sectionRef);

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} a2-edge`}
    >
      <h2 className={styles.heading}>
        <span>Spend 6 Months Hiring.</span> <span>Or Start in 48 Hours.</span>
      </h2>

      <div className={styles.compare}>
        {/* The A2 Media column, drawn as one panel behind the table. */}
        <div className={styles.panel} aria-hidden="true" />
        <table className={styles.table}>
          <caption className={styles.srOnly}>
            6-month cost of video, In-House compared with A2 Media
          </caption>
          <thead>
            <tr>
              <th scope="col">
                <span className={styles.srOnly}>Role</span>
              </th>
              <th scope="col" className={styles.inHouse}>In-House</th>
              <th scope="col" className={styles.a2}>A2 Media</th>
            </tr>
          </thead>
          <tbody>
            {ROLES.map((r) => (
              <RoleRow key={r.role} {...r} />
            ))}
          </tbody>
          <tfoot>
            <tr ref={totalRef}>
              <th scope="row">6-month cost</th>
              <td className={`${styles.total} ${styles.red}`}>
                {/* The visible number counts up, so screen readers get their own. */}
                <span ref={ihRef} aria-hidden="true">{IH_FINAL}</span>
                <span className={styles.srOnly}>{IH_FINAL}</span>
              </td>
              <td className={`${styles.total} ${styles.green}`}>
                <span className={styles.pop}>$90K</span>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <p className={styles.savings}>
        Oh, and save <strong>$346,000</strong>{" "}
        while you&apos;re at it.
      </p>
      <p className={styles.note}>In-house cost is before recruiting, ramp time and turnover.</p>
    </section>
  );
}
