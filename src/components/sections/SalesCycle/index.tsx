"use client";

import { useRef, useState } from "react";
import { VidyardPopup } from "@/components/video/VidyardPlayer";
import { useArrive } from "../_shared/useArrive";
import styles from "./SalesCycle.module.css";

type Moment = {
  stage: string;
  problem?: string;
  fix?: string;
  videoId: string; // Vidyard, with a still in public/video-stills
};

const MOMENTS: Moment[] = [
  {
    stage: "Cold outreach",
    problem: "They've never heard of you.",
    fix: "A quick video explainer to get them excited about what you do.",
    videoId: "k21FgSF3vhT9wAf5bFPCHy",
  },
  {
    stage: "Before the demo",
    problem: "Help them show up prepared.",
    fix: "An explainer video that shows your buyer that you understand how they feel.",
    videoId: "4ySk2iAHVGmpRg5EJpxH4k",
  },
  {
    stage: "After the demo",
    problem: "Help them learn more.",
    fix: "A longer-form breakdown video to show them how the tool works in-depth.",
    videoId: "A7zzusHiKy1twyJKxbNkVu",
  },
  {
    stage: "Negotiation",
    problem: "Give them confidence.",
    fix: "A customer testimonial video to show your champion that your customers love it too.",
    videoId: "4HbeXfKB3iJvV5pkSVvvGm",
  },
];

export default function SalesCycle() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Moment | null>(null);

  // Part 1b — draw the connecting line 01 -> 04 once, when the row is reached.
  const railRef = useRef<HTMLDivElement>(null);
  useArrive(railRef, styles.armed, styles.drawn);

  function open(moment: Moment) {
    setActive(moment);
    dialogRef.current?.showModal();
  }

  return (
    <section id="sales-cycle" className={`${styles.section} a2-flush`} aria-labelledby="sales-cycle-heading">
      <div className={styles.inner}>
        <h2 id="sales-cycle-heading" className={styles.heading}>
          Right video. Right time.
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
                  <img src={`/video-stills/${m.videoId}.webp`} alt="" loading="lazy" className={styles.thumb} />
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
          <div className={styles.player}>
            <VidyardPopup id={active.videoId} />
          </div>
        )}
      </dialog>
    </section>
  );
}
