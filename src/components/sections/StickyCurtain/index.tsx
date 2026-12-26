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
import { STUDIES, type Study } from "../StoryScroll/_shared";
import { useSlideOver } from "../_shared/useSlideOver";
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
      ["42%", "Faster close (60 to 35 days)"],
      ["7,000", "Summit attendees"],
      ["100+", "Videos in 1.5 years"],
    ],
    modalStats: [
      ["$600K", "Closed-won from video"],
      ["42%", "Faster close (60 to 35 days)"],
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
  const [openId, setOpenId] = useState<string | null>(null);
  const cardEls = useRef<Record<string, HTMLButtonElement | null>>({});

  // Section rises over SalesCycle, tied to scroll.
  const sectionRef = useRef<HTMLElement>(null);
  useSlideOver(sectionRef);

  const openStudy = openId ? STUDIES.find((s) => s.id === openId) ?? null : null;

  return (
    <>
    {/* Menu link target. Outside the section, so the link lands in the right
        place while the section is still lifting. */}
    <div id="Studies" className={styles.anchor} />
    <section ref={sectionRef} className={`${styles.section} a2-edge`}>
      <div className={styles.panelArea}>
        <div className={styles.panelInner}>
          <div className={styles.panelHead}>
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
    </>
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
