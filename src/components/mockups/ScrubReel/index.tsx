"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { VidyardPopup, VidyardPreview } from "@/components/video/VidyardPlayer";
import styles from "./ScrubReel.module.css";

export type ScrubFormat = {
  label: string;
  sub: string;
  videoId: string; // Vidyard
  aspect: string;
  client: string;
};

export const DEFAULT_FORMATS: ScrubFormat[] = [
  {
    label: "Shorts & Ads",
    sub: "Reels and paid ads built for the feed.",
    videoId: "iYyvZZpa9amAjTrkQrFm5d",
    aspect: "9 / 16",
    client: "BlueConic",
  },
  {
    label: "Product Launches",
    sub: "Keep your customers excited about what's coming.",
    videoId: "9XSjK2pBs9WKZreaqXVoJ9",
    aspect: "16 / 9",
    client: "Slate",
  },
  {
    label: "Sizzle reel",
    sub: "Trailers that bring the hype.",
    videoId: "QLhxGWemfnHUQS42m1tU8n",
    aspect: "16 / 9",
    client: "A2 Media",
  },
  {
    label: "Customer Stories",
    sub: "Make your customers look good.",
    videoId: "4HbeXfKB3iJvV5pkSVvvGm",
    aspect: "16 / 9",
    client: "Chili Piper",
  },
  {
    label: "Sponsored Videos",
    sub: "Create videos your partners can't wait to show off.",
    videoId: "ALLvt4Rvm5NyGw7XV4uiNX",
    aspect: "16 / 9",
    client: "Christina Le",
  },
  {
    label: "Storytelling",
    sub: "Entertain your customers while teaching them.",
    videoId: "6m9aDiQ6iiJ4Wi2UG8s172",
    aspect: "16 / 9",
    client: "Slate",
  },
  {
    label: "Animated Explainers",
    sub: "Visualize what cameras can't capture.",
    videoId: "n2WGgcdfmcgPnSMobP1v8V",
    aspect: "16 / 9",
    client: "Close",
  },
  {
    label: "Talking Head Videos",
    sub: "Founder and executive thought leadership.",
    videoId: "Wubf5NsazRAWgMUYAmpB4h",
    aspect: "16 / 9",
    client: "Asana",
  },
  {
    label: "Brand Refresh",
    sub: "Turn your new look into an iconic video.",
    videoId: "wPzSHNf5vnzwTiY86YjuVg",
    aspect: "16 / 9",
    client: "A2 Media",
  },
  {
    label: "Episodic Series",
    sub: "Keep bringing your prospects back with addictive content.",
    videoId: "yX6gvD7pYmBFWtnqmG9AYJ",
    aspect: "16 / 9",
    client: "Close",
  },
  {
    label: "YouTube Series",
    sub: "Make your audience love learning things with you.",
    videoId: "C4pvWFvzuP65iw9nsmrcKC",
    aspect: "16 / 9",
    client: "Powerchord",
  },
];

/* Players are heavy, so only cards near the screen get one, and only the most
   visible few play. */
const MAX_PLAYING = 3;

export default function ScrubReel({
  formats = DEFAULT_FORMATS,
}: { formats?: ScrubFormat[] } = {}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  // Which cards hold a player, and which of those should be moving.
  const [cards, setCards] = useState<{ near: number[]; seen: number[] }>({ near: [], seen: [] });

  const open = formats.find((f) => f.videoId === openId);

  const openCard = useCallback((id: string, el: HTMLElement) => {
    openerRef.current = el;
    setHovered(null);
    setOpenId(id);
  }, []);
  const close = useCallback(() => {
    setOpenId(null);
    openerRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    let raf = 0;
    let travel = 0;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const still = saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const measure = () => {
      const strip = stripRef.current;
      if (!strip) return;
      travel = Math.max(0, strip.scrollWidth - window.innerWidth + 32);
      setMaxTranslate(travel);
    };
    const pickCards = (p: number, top: number, bottom: number) => {
      const strip = stripRef.current;
      if (!strip || still) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const near: number[] = [];
      const visible: { i: number; share: number }[] = [];
      if (top < vh * 2 && bottom > -vh) {
        const onScreen = top < vh * 0.7 && bottom > vh * 0.3;
        Array.from(strip.children).forEach((el, i) => {
          const card = el as HTMLElement;
          const left = card.offsetLeft - p * travel;
          const right = left + card.offsetWidth;
          if (right > -vw * 0.4 && left < vw * 1.4) near.push(i);
          const shown = Math.min(right, vw) - Math.max(left, 0);
          if (onScreen && shown > 40) visible.push({ i, share: shown / card.offsetWidth });
        });
      }
      const seen = visible
        .sort((a, b) => b.share - a.share)
        .slice(0, MAX_PLAYING)
        .map((v) => v.i)
        .sort((a, b) => a - b);
      setCards((prev) =>
        prev.near.join() === near.join() && prev.seen.join() === seen.join() ? prev : { near, seen },
      );
    };
    const update = () => {
      raf = 0;
      const w = wrapRef.current;
      if (!w) return;
      const r = w.getBoundingClientRect();
      // The bottom padding is room for the next section's rounded edge, not
      // reel travel: finish while the reel is still pinned.
      const total = w.offsetHeight - window.innerHeight - parseFloat(getComputedStyle(w).paddingBottom);
      const p = total > 0 ? Math.max(0, Math.min(1, -r.top / total)) : 0;
      setProgress(p);
      pickCards(p, r.top, r.bottom);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const t = window.setTimeout(onResize, 800);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(t);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [openId, close]);

  const atEnd = progress > 0.85;

  return (
    <section ref={wrapRef} id="work" className={`${styles.wrap} a2-edge`}>
      <div className={styles.sticky} data-end={atEnd || undefined}>
        <div className={styles.head}>
          <h2 className={styles.heading}>
            Any video format you can think of, <span className="a2-serif">we make it.</span>
          </h2>
          <p style={{ color: "#fff", fontSize: 13.5, letterSpacing: "0.01em", margin: "12px 0 0", fontStyle: "italic" }}>
            Say it with us as you scroll. &ldquo;ooooh. ahhhhh.&rdquo;
          </p>
        </div>

        <div className={styles.viewport}>
          <div
            ref={stripRef}
            className={styles.strip}
            style={{ transform: `translate3d(${-(progress * maxTranslate)}px, 0, 0)` }}
          >
            {formats.map((f, i) => (
              <button
                key={f.videoId}
                type="button"
                className={styles.card}
                style={{ aspectRatio: f.aspect }}
                onClick={(e) => openCard(f.videoId, e.currentTarget)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(i)}
                onPointerLeave={() => setHovered(null)}
                aria-label={`Play ${f.label}`}
              >
                <div className={styles.frameInner}>
                  <VidyardPreview
                    id={f.videoId}
                    mounted={cards.near.includes(i)}
                    playing={cards.seen.includes(i) && hovered !== i && !openId}
                  />
                </div>
                <div className={styles.shim} aria-hidden />
                <div className={styles.idx}>{String(i + 1).padStart(2, "0")}</div>
                <div className={styles.client}>{f.client}</div>
                <div className={styles.playOverlay} aria-hidden>
                  <div className={styles.playBtn}>
                    <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <div className={styles.playLabel}>Click to watch</div>
                </div>
                <div className={styles.meta}>
                  <div className={styles.label}>{f.label}</div>
                  <div className={styles.subLabel}>{f.sub}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.progressTrack}>
          <div className={styles.progressBar} style={{ width: `${progress * 100}%` }} />
        </div>
        <div className={styles.footer}>
          <span className={styles.scrollHint}>Scroll to explore →</span>
        </div>
        <div
          className={styles.moreWork}
          style={{ opacity: atEnd ? 1 : 0, pointerEvents: atEnd ? "auto" : "none" }}
          aria-hidden={!atEnd}
        >
          <a href="https://a2mediaca.hubs.vidyard.com/" target="_blank" rel="noreferrer" className={styles.moreWorkLink} tabIndex={atEnd ? 0 : -1}>
            <span className={styles.moreWorkPlay} aria-hidden>
              <svg viewBox="0 0 12 12" width="11" height="11" fill="currentColor">
                <path d="M2 1v10l9-5z" />
              </svg>
            </span>
            <span className={styles.moreWorkText}>See even more work</span>
          </a>
        </div>
      </div>

      {open ? (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={open.label} onClick={close}>
          <button type="button" className={styles.closeBtn} onClick={close} aria-label="Close video" autoFocus>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" width="22" height="22">
              <path d="M6 6L18 18M6 18L18 6" />
            </svg>
          </button>
          <div className={styles.lightboxFrame} style={{ aspectRatio: open.aspect }} onClick={(e) => e.stopPropagation()}>
            <VidyardPopup key={open.videoId} id={open.videoId} />
          </div>
          <div className={styles.lightboxMeta}>
            <div className={styles.lightboxLabel}>{open.label}</div>
            <div className={styles.lightboxSub}>{open.sub}</div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
