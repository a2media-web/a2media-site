"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./SalesCycle.module.css";

type Moment = {
  stage: string;
  problem?: string;
  fix?: string;
  wistiaId: string;
  thumb: string;
};

const MOMENTS: Moment[] = [
  {
    stage: "Cold outreach",
    problem: "They've never heard of you.",
    fix: "A quick video explainer to get them excited about what you do.",
    wistiaId: "5ddlumluo1",
    thumb: "https://embed-ssl.wistia.com/deliveries/fef001f6fa82b0e330521e01da28be43.jpg?image_crop_resized=640x400",
  },
  {
    stage: "Before the demo",
    problem: "Help them show up prepared.",
    fix: "An explainer video that shows your buyer that you understand how they feel.",
    wistiaId: "yz15eim6ki",
    thumb: "https://embed-ssl.wistia.com/deliveries/9baa1bb2e707aa24851e4dda4576a1fc.jpg?image_crop_resized=640x400",
  },
  {
    stage: "After the demo",
    problem: "Help them learn more.",
    fix: "A longer-form breakdown video to show them how the tool works in-depth.",
    wistiaId: "olfd3rvsxv",
    thumb: "https://embed-ssl.wistia.com/deliveries/3019e7bd61c22ccc66a91edcfb1718c7.jpg?image_crop_resized=640x400",
  },
  {
    stage: "Negotiation",
    problem: "Give them confidence.",
    fix: "A customer testimonial video to show your champion that your customers love it too.",
    wistiaId: "wyj54nrmol",
    thumb: "https://embed-ssl.wistia.com/deliveries/38b4017192192406c4796571f9e98760.jpg?image_crop_resized=640x400",
  },
];

export default function SalesCycle() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Moment | null>(null);

  // Part 1b — draw the connecting line 01 -> 04 once, on scroll-in. Gated via
  // classList so SSR / no-JS render the final, fully-drawn line.
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = railRef.current;
    if (!el) return;
    el.classList.add(styles.armed);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          el.classList.remove(styles.armed);
          el.classList.add(styles.drawn);
          io.disconnect();
          break;
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function open(moment: Moment) {
    setActive(moment);
    dialogRef.current?.showModal();
  }

  return (
    <section id="sales-cycle" className={`${styles.section} a2-flush`} aria-labelledby="sales-cycle-heading">
      <div className={styles.inner}>
        <h2 id="sales-cycle-heading" className={styles.heading}>
          Right video. <span className="a2-serif">Right time.</span>
        </h2>
        <p className={styles.sub}>4 real examples of videos used to accelerate deals.</p>

        <div ref={railRef} className={styles.rail}>
          <span className={styles.railLine} aria-hidden />
          <div className={styles.grid}>
            {MOMENTS.map((m, i) => (
              <button
                key={m.stage}
                type="button"
                className={styles.card}
                onClick={() => open(m)}
                aria-label={`${m.stage}: watch the video`}
              >
                <span className={styles.media}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.thumb} alt="" loading="lazy" className={styles.thumb} />
                  <span className={styles.num} aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.playBtn} aria-hidden>
                    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </span>
                <span className={styles.body}>
                  <span className={styles.stage}>{m.stage}</span>
                  {m.problem && <span className={styles.problem}>{m.problem}</span>}
                  {m.fix && <span className={styles.fix}>{m.fix}</span>}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={active ? `${active.stage} video` : "Video"}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <button
          type="button"
          className={styles.close}
          aria-label="Close video"
          onClick={() => dialogRef.current?.close()}
        >
          &times;
        </button>
        {active && (
          <iframe
            className={styles.player}
            src={`https://fast.wistia.net/embed/iframe/${active.wistiaId}?autoPlay=true`}
            title={`${active.stage} video`}
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        )}
      </dialog>
    </section>
  );
}
