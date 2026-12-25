"use client";

import { useRef, useState } from "react";
import styles from "./SalesCycle.module.css";

const MOMENTS = [
  {
    stage: "Cold outreach",
    problem: "They've never heard of you.",
    fix: "A 28-second short that earns the reply.",
    client: "BlueConic",
    wistiaId: "apivro02ry",
    thumb: "https://embed-ssl.wistia.com/deliveries/2f11fb4839566c8683da21d3d6aaa52ed90186cc.jpg?image_crop_resized=640x400",
  },
  {
    stage: "Before the demo",
    problem: "They don't get what you do yet.",
    fix: "An explainer, so the call starts halfway done.",
    client: "Close",
    wistiaId: "qidqrdit0r",
    thumb: "https://embed-ssl.wistia.com/deliveries/4a2bee14633e63ce6ec3418ca39101eeeb50cd7a.jpg?image_crop_resized=640x400",
  },
  {
    stage: "After the demo",
    problem: "They like it. Their boss hasn't met you.",
    fix: "A customer story your champion can forward.",
    client: "Chili Piper",
    wistiaId: "wyj54nrmol",
    thumb: "https://embed-ssl.wistia.com/deliveries/38b4017192192406c4796571f9e98760.jpg?image_crop_resized=640x400",
  },
  {
    stage: "Stalled deal",
    problem: "It's gone quiet.",
    fix: "A launch video that gives reps a reason to follow up.",
    client: "Slate",
    wistiaId: "sunf403e3b",
    thumb: "https://embed-ssl.wistia.com/deliveries/d6504a1beadb1ab513de295f0ddec6de.jpg?image_crop_resized=640x400",
  },
];

type Moment = (typeof MOMENTS)[number];

export default function SalesCycle() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Moment | null>(null);

  function open(moment: Moment) {
    setActive(moment);
    dialogRef.current?.showModal();
  }

  return (
    <section id="sales-cycle" className={styles.section} aria-labelledby="sales-cycle-heading">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>One video per moment</p>
        <h2 id="sales-cycle-heading" className={styles.heading}>
          Where each video fits in your sales cycle.
        </h2>
        <p className={styles.sub}>Your reps shouldn&apos;t have to guess which one to send.</p>

        <div className={styles.grid}>
          {MOMENTS.map((m) => (
            <button
              key={m.stage}
              type="button"
              className={styles.card}
              onClick={() => open(m)}
              aria-label={`${m.stage}: watch the ${m.client} video`}
            >
              <span className={styles.media}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.thumb} alt="" loading="lazy" className={styles.thumb} />
                <span className={styles.tag}>&#9654; {m.client}</span>
              </span>
              <span className={styles.body}>
                <span className={styles.stage}>{m.stage}</span>
                <span className={styles.problem}>{m.problem}</span>
                <span className={styles.fix}>{m.fix}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={active ? `${active.client} video` : "Video"}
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
            title={`${active.client} video`}
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        )}
      </dialog>
    </section>
  );
}
