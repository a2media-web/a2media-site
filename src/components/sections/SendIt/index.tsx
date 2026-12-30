"use client";

import { useRef } from "react";
import { useArrive } from "../_shared/useArrive";
import { useSlideOver } from "../_shared/useSlideOver";
import styles from "./SendIt.module.css";

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden>
    <path d="M8 5v14l11-7z" />
  </svg>
);

const LikeIcon = () => (
  <svg className={styles.icon} viewBox="0 0 24 24" width="20" height="20" aria-hidden>
    <path d="M7 11v9H3v-9zM7 11l4-8c1.700 0 2.500 1.200 2.200 2.800L12.500 9H19a2 2 0 0 1 2 2.400l-1.300 6.900A2 2 0 0 1 17.700 20H7" />
  </svg>
);

export default function SendIt() {
  const sectionRef = useRef<HTMLElement>(null);
  const organicRef = useRef<HTMLDivElement>(null);
  const salesRef = useRef<HTMLDivElement>(null);

  // Once the visitor reaches each card: the post and the email slide up, then
  // "Sent" fades in. Plays once.
  useArrive(organicRef, styles.armed, styles.played);
  useArrive(salesRef, styles.armed, styles.played);

  // Section rises over ScrubReel, tied to scroll.
  useSlideOver(sectionRef);

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} a2-edge`}
      aria-labelledby="sendit-heading"
    >
      <div className={styles.inner}>
        <h2 id="sendit-heading" className={styles.heading}>
          Just posting{" "}
          <span className="a2-serif">doesn&apos;t close deals.</span>
        </h2>
        <p className={styles.sub}>
          Organic social helps people find you.
          <br />
          Sales videos help your reps close deals.
        </p>

        <div className={styles.grid}>
          {/* Organic social: a post in the feed */}
          <div ref={organicRef} className={`${styles.card} ${styles.organic}`}>
            <div className={`${styles.mock} ${styles.mockFeed}`}>
              <div className={`${styles.sheet} ${styles.post} ${styles.arrive}`}>
                {/* The posts before and after it, cut off by the card. */}
                <div className={`${styles.neighbor} ${styles.before}`} aria-hidden>
                  <i className={styles.greyPic} />
                  <span>
                    <i className={styles.greyDot} />
                    <i className={styles.greyBar} />
                  </span>
                </div>
                <div className={`${styles.neighbor} ${styles.after}`} aria-hidden>
                  <span>
                    <i className={styles.greyDot} />
                    <i className={styles.greyBar} />
                  </span>
                  <i className={styles.greyPic} />
                </div>
                <div className={styles.postHead}>
                  <span className={styles.postAvatar} aria-hidden>
                    Y
                  </span>
                  Your company
                </div>
                <p className={styles.text}>We&apos;re excited to announce a new series!</p>
                <div className={styles.video}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/jen-vs-will.webp" alt="Jen vs. Will, a video by Close" loading="lazy" className={styles.thumb} />
                  <span className={`${styles.play} ${styles.playCorner}`}>
                    <PlayIcon />
                  </span>
                </div>
                <div className={styles.likes}>
                  <LikeIcon /> 12 likes
                </div>
              </div>
            </div>
            <div className={styles.cardFoot}>
              <span className={styles.cardTitle}>Organic social</span>
              <span className={styles.cardDesc}>Made to get you noticed.</span>
            </div>
          </div>

          <span className={styles.vs} aria-hidden>
            <span className={styles.vsBadge}>vs</span>
          </span>

          {/* Sales videos: an email to one buyer */}
          <div ref={salesRef} className={styles.card}>
            <div className={`${styles.mock} ${styles.mockSales}`}>
              <div className={`${styles.sheet} ${styles.email}`}>
                <div className={styles.emailBar}>
                  New email
                  <span className={styles.sent}>
                    <span className={styles.sentTick} aria-hidden>
                      ✓
                    </span>
                    Sent
                  </span>
                </div>
                <div className={styles.to}>
                  <span>To</span>
                  <b>Your buyer</b>
                </div>
                <div className={styles.arrive}>
                  <p className={styles.text}>
                    Here&apos;s a customer story you can share with the team.
                  </p>
                  <div className={styles.video}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/sales-video-still.png" alt="A2 Media sales video still" loading="lazy" className={styles.thumb} />
                    <span className={styles.play}>
                      <PlayIcon />
                    </span>
                  </div>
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
