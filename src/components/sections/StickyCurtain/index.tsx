"use client";

/* C-3-1 — Sticky Curtain + three-up Case Studies.
 * The curtain morph (fail -> success) is unchanged. Below it, the case
 * studies render as three always-visible cards. Clicking a card morphs it
 * open into a modal (button-morph, like the Cal booking modal) that holds
 * the full before/after/engine story. Card-face copy lives in CARD_META;
 * the modal's deep content comes from STUDIES in ../StoryScroll/_shared.
 */

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import { createPortal } from "react-dom";
import { STUDIES, TICKER, range, type Study } from "../StoryScroll/_shared";
import styles from "./StickyCurtain.module.css";

type CardMeta = {
  role: string;
  herolab: string;
  stats: [string, string][];
  modalStats: [string, string][];
  before: string;
  after: string;
};

const CARD_META: Record<string, CardMeta> = {
  partnerhacker: {
    role: "First video hire",
    herolab: "from launch to acquired ($0 to exit)",
    stats: [
      ["$900K+", "Closed-won in sponsorships"],
      ["5,000", "Summit attendees"],
      ["50", "Videos produced"],
    ],
    modalStats: [
      ["$900K+", "Closed-won in sponsorships"],
      ["5,000", "Summit attendees"],
      ["8 mo", "Launch to acquisition"],
      ["50", "Videos produced"],
    ],
    before: "No video team, or marketing efforts",
    after: "the leading voice in partnerships on LinkedIn",
  },
  reveal: {
    role: "Content engine from scratch",
    herolab: "closed-won revenue attributed to video",
    stats: [
      ["40%", "Faster close (60 to 35 days)"],
      ["7,000", "Summit attendees"],
      ["100+", "Videos in 1.5 years"],
    ],
    modalStats: [
      ["$600K", "Closed-won from video"],
      ["40%", "Faster close (60 to 35 days)"],
      ["7,000", "Summit attendees"],
      ["100+", "Videos in 1.5 years"],
    ],
    before: "Outbound GTM strategy stalling",
    after: "with video, sales cycle went from 60 to 35 days",
  },
  okta: {
    role: "YouTube revived & scaled",
    herolab: "new subscribers added organically",
    stats: [
      ["5.2M+", "Total video views"],
      ["35%", "Video-sourced event regs"],
      ["2", "Channels revived & scaled"],
    ],
    modalStats: [
      ["5.2M+", "Total video views"],
      ["22K+", "New subscribers"],
      ["35%", "Video-sourced event regs"],
      ["2", "Channels revived"],
    ],
    before: "Bleeding subs, flat organic",
    after: "a trusted resource for developers",
  },
};

export default function StickyCurtain() {
  const morphRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const cardEls = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const w = morphRef.current;
      if (!w) return;
      const r = w.getBoundingClientRect();
      const total = w.offsetHeight - window.innerHeight;
      const scrolled = -r.top;
      const p = total > 0 ? Math.max(0, Math.min(1, scrolled / total)) : 0;
      setProgress(p);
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

  // Wider, slower crossfade so the transition has room to breathe.
  const failOpacity = 1 - range(progress, 0.35, 0.62);
  const successOpacity = range(progress, 0.45, 0.78);

  const openStudy = openId ? STUDIES.find((s) => s.id === openId) ?? null : null;

  return (
    <section className={styles.section}>
      <div ref={morphRef} className={styles.morphArea}>
        <div className={styles.morphSticky}>
          <div
            className={styles.failLayer}
            style={{
              opacity: failOpacity,
              pointerEvents: failOpacity > 0.05 ? "auto" : "none",
            }}
            aria-hidden={failOpacity < 0.05}
          >
            <p className={styles.eyebrowFail}>Without a Video Engine</p>
            <h2 className={styles.headingFail}>
              Every month you&apos;re spending more and closing less.
            </h2>
            <div className={styles.tickerWrap}>
              <div className={styles.ticker}>
                {[...TICKER, ...TICKER].map((t, i) => (
                  <span key={i} className={styles.tickerItem}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <p className={styles.bottomFail}>There&apos;s a better way.</p>
          </div>

          <div
            className={styles.successLayer}
            style={{ opacity: successOpacity }}
          >
            <p className={styles.eyebrowSuccess}>With a Video Engine</p>
            <h2 className={styles.headingSuccess}>
              Deals move 30-50% faster<br />
              <span>because your prospects already trust you.</span>
            </h2>
            <p className={styles.proofCue}>See the proof</p>
            <div className={styles.scrollArrow} aria-hidden>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                width="32"
                height="32"
              >
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div id="Studies" className={styles.panelArea}>
        <div className={styles.panelInner}>
          <div className={styles.panelHead}>
            <p className={styles.panelEyebrow}>The receipts</p>
            <h2 className={styles.panelHeading}>Case Studies</h2>
          </div>

          <div className={styles.csCards}>
            {STUDIES.map((s) => {
              const meta = CARD_META[s.id];
              if (!meta) return null;
              return (
                <button
                  key={s.id}
                  type="button"
                  ref={(el) => {
                    cardEls.current[s.id] = el;
                  }}
                  className={styles.csCard}
                  onClick={() => setOpenId(s.id)}
                  aria-haspopup="dialog"
                >
                  <span className={styles.csBadge}>{s.name}</span>
                  <span className={styles.csRole}>{meta.role}</span>
                  <span className={styles.csHero}>{s.bigStat}</span>
                  <span className={styles.csHerolab}>{meta.herolab}</span>
                  <span className={styles.csStats}>
                    {meta.stats.map(([num, label]) => (
                      <span key={label} className={styles.csStatRow}>
                        <span className={styles.csStatNum}>{num}</span>
                        <span className={styles.csStatLabel}>{label}</span>
                      </span>
                    ))}
                  </span>
                  <span className={styles.csBA}>
                    <span className={styles.csBAt}>{meta.before}</span>
                    <span className={styles.csBAarrow} aria-hidden>
                      &rarr;
                    </span>
                    <span className={styles.csBAa}>{meta.after}</span>
                  </span>
                  <span className={styles.csLink}>
                    Click to read more{" "}
                    <span aria-hidden>&rarr;</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {openStudy ? (
        <StoryModal
          study={openStudy}
          meta={CARD_META[openStudy.id]}
          cardEls={cardEls}
          onClose={() => setOpenId(null)}
        />
      ) : null}
    </section>
  );
}

function StoryModal({
  study,
  meta,
  cardEls,
  onClose,
}: {
  study: Study;
  meta: CardMeta;
  cardEls: MutableRefObject<Record<string, HTMLButtonElement | null>>;
  onClose: () => void;
}) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const originRect = () =>
    cardEls.current[study.id]?.getBoundingClientRect() ?? null;

  useLayoutEffect(() => {
    const m = modalRef.current;
    const bd = backdropRef.current;
    if (!m || !bd) return;

    const r = originRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const W = Math.min(720, vw - 40);
    const H = Math.min(580, vh - 56);
    const top = (vh - H) / 2;
    const left = (vw - W) / 2;

    if (r) {
      m.style.top = `${r.top}px`;
      m.style.left = `${r.left}px`;
      m.style.width = `${r.width}px`;
      m.style.height = `${r.height}px`;
    } else {
      m.style.top = `${top}px`;
      m.style.left = `${left}px`;
      m.style.width = `${W}px`;
      m.style.height = `${H}px`;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        bd.classList.add(styles.fsShow);
        m.classList.add(styles.fsOpen);
        m.style.top = `${top}px`;
        m.style.left = `${left}px`;
        m.style.width = `${W}px`;
        m.style.height = `${H}px`;
      }),
    );

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    const m = modalRef.current;
    const bd = backdropRef.current;
    const r = originRect();
    if (m && bd) {
      bd.classList.remove(styles.fsShow);
      m.classList.remove(styles.fsOpen);
      if (r) {
        m.style.top = `${r.top}px`;
        m.style.left = `${r.left}px`;
        m.style.width = `${r.width}px`;
        m.style.height = `${r.height}px`;
      }
    }
    window.setTimeout(() => onCloseRef.current(), 460);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close]);

  return createPortal(
    <>
      <div
        ref={backdropRef}
        className={styles.fsBackdrop}
        onClick={close}
        role="presentation"
      />
      <div
        ref={modalRef}
        className={styles.fsModal}
        role="dialog"
        aria-modal="true"
        aria-label={`${study.name} case study`}
      >
        <button
          type="button"
          className={styles.fsClose}
          onClick={close}
          aria-label="Close"
        >
          ×
        </button>
        <div className={styles.fsScroll}>
          <span className={styles.csBadge}>{study.name}</span>
          <div className={styles.fsHero}>{study.bigStat}</div>
          <div className={styles.fsHerolab}>{meta.herolab}</div>
          <div className={styles.fsStatGrid}>
            {meta.modalStats.map(([num, label]) => (
              <div key={label} className={styles.fsStat}>
                <div className={styles.fsStatNum}>{num}</div>
                <div className={styles.fsStatLabel}>{label}</div>
              </div>
            ))}
          </div>
          <div className={styles.fsBlocks}>
            <div className={`${styles.fsBlock} ${styles.fsBefore}`}>
              <div className={styles.fsLab}>
                <span className={styles.fsDot} /> Before A2
              </div>
              <p>{study.before}</p>
            </div>
            <div className={`${styles.fsBlock} ${styles.fsAfter}`}>
              <div className={styles.fsLab}>
                <span className={styles.fsDot} /> After A2
              </div>
              <p>{study.after}</p>
            </div>
          </div>
          <div className={styles.fsEngine}>
            <div className={styles.fsEngineLab}>
              <span aria-hidden>⚙</span> {study.videoEngine.title}
            </div>
            <p>{study.videoEngine.body}</p>
          </div>
          {study.closingPill ? (
            <div className={styles.fsClosing}>
              {study.closingPill.text}{" "}
              <strong>{study.closingPill.emphasis}</strong>
            </div>
          ) : null}
        </div>
      </div>
    </>,
    document.body,
  );
}
