"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import styles from "./Pricing.module.css";
import { useBookingModal } from "@/components/booking/BookingProvider";
import PriceNote from "./PriceNote";
import { useSlideOver } from "../_shared/useSlideOver";
import { useSplitLine } from "./useSplitLine";

/* Two ways to work with us. Both CTAs open the in-page Cal BookingModal via
   useBookingModal. Passing the click event `e` is what enables the button-morph
   transition (the CTA pill grows into the modal) — never drop it.
     Video Project ($5K)   → "meeting"  (the original one-off $5K Cal event)
     30-Day Pilot ($15K) → "engine"   (the $15-40K plan's Cal event) */

type DescPara = { text: string; green?: boolean };
type Section = {
  label?: string;
  meta?: string;
  lead?: string;
  items: string[];
  collapsible?: boolean;
};

type Plan = {
  key: string;
  name: string;
  price: string;
  unit: string;
  cardLine: string;
  cta: string;
  booking: "meeting" | "engine";
  badge: string;
  featured?: boolean;
  desc?: DescPara[];
  sections: Section[];
};

const PLANS: Plan[] = [
  {
    key: "videoproject",
    name: "Video Project",
    price: "$5K",
    unit: "starting, one-time",
    cardLine: "Launches, explainers, campaigns, you name it.",
    cta: "Book a Free Discovery Call",
    booking: "meeting",
    badge: "One-time",
    desc: [
      {
        text: "For when you need a great video, like, yesterday.",
      },
    ],
    sections: [
      {
        items: [
          "We make your content unscrollawayable",
          "We design and build your video in 1-2 weeks",
          "So good you'll play it at your wedding (we don't recommend this)",
        ],
      },
    ],
  },
  {
    key: "pilot",
    name: "30-Day Pilot",
    price: "$15K",
    unit: "starting",
    cardLine: "Most people try a pilot first. Sets you up for 6 months.",
    cta: "Book a Free Discovery Call",
    booking: "engine",
    badge: "Most Popular",
    featured: true,
    desc: [
      {
        text: "We stalk your buyers online (legally), talk to them, and listen to your sales calls. Then we make 3 videos that make it seem like we read their minds.",
      },
    ],
    sections: [
      {
        label: "What you get",
        items: [
          "3 no-BS videos your sales team can use to close prospects faster",
          "A deep dive into what your buyers want, fear, and need to hear before they say yes",
          "Your next 6 months of video mapped out",
          "Only 2-4 hours of your team's time needed, total",
        ],
      },
      {
        label: "Custom Monthly Plan",
        meta: "3-6 months",
        lead: "Everything in the 30-Day Pilot, plus:",
        collapsible: true,
        items: [
          "2 to 4 done-for-you videos per week (long-form + short-form cuts)",
          "We put an on-camera creator on your brand full-time, so your video series runs even when your team doesn't have the time",
          "72-hour turnaround (most agencies take 1 to 2 weeks)",
          "AEO video ranking: be the first brand AI suggests to your buyers",
          "Full-funnel scripts that move buyers from aware to ready to close",
          "Videos mapped to every stage of the buyer journey, from discovery to close",
          "A dedicated team that learns your voice and what your buyers want to hear",
          "Monthly strategy reviews + competitor audits, so you double down on what's converting",
          "1:1 executive video coaching for your leadership team",
        ],
      },
    ],
  },
];

function PlanCard({
  plan,
  onOpenDetails,
}: {
  plan: Plan;
  onOpenDetails: (plan: Plan) => void;
}) {
  const { open: openBooking } = useBookingModal();
  const isHero = Boolean(plan.featured);
  return (
    <div className={`${styles.mCard} ${isHero ? styles.mHero : ""}`}>
      <span className={`${styles.mTag} ${isHero ? styles.mTagHot : ""}`}>
        {plan.badge}
      </span>
      <h3 className={styles.mName}>{plan.name}</h3>
      <div className={styles.mPrice}>
        {plan.price}
        <small>{plan.unit}</small>
        {plan.key === "pilot" && <PriceNote />}
      </div>
      <p className={styles.mDesc}>{plan.cardLine}</p>

      <div className={styles.mSpacer} />

      <button
        type="button"
        className={styles.mWiBox}
        onClick={() => onOpenDetails(plan)}
        aria-haspopup="dialog"
      >
        <span>What&apos;s included</span>
        <span className={styles.mWiPlus} aria-hidden>
          +
        </span>
      </button>
      {/* Passing `e` keeps the Cal button-morph animation — do not remove it. */}
      <button
        type="button"
        onClick={(e) => openBooking(plan.booking, e)}
        className={styles.mCta}
      >
        {plan.cta} <span aria-hidden>&rarr;</span>
      </button>
    </div>
  );
}

export default function Pricing() {
  const [modalPlan, setModalPlan] = useState<Plan | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const stemRef = useRef<SVGSVGElement>(null);
  const forkRef = useRef<SVGSVGElement>(null);

  // Cards stacked: the section rises over the savings line above.
  // Cards side by side: a line runs down from it and splits, one end per card.
  // Both tied to scroll.
  useSlideOver(sectionRef, 900);
  useSplitLine(stemRef, forkRef);

  return (
    <section ref={sectionRef} id="Pricing" className={styles.section}>
      <div className={styles.inner}>
        <svg ref={stemRef} className={styles.stem} viewBox="0 0 12 90" aria-hidden="true">
          <defs>
            <linearGradient id="pricingStem" x1="0" y1="0" x2="0" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="var(--a2-aqua-teal)" />
              <stop offset="1" stopColor="var(--a2-electric-purple)" />
            </linearGradient>
          </defs>
          <path pathLength={1} stroke="url(#pricingStem)" d="M6 2V88" />
        </svg>
        <h2 className={styles.heading}>
          Two ways <span className="a2-serif">to work with us.</span>
        </h2>
        <svg ref={forkRef} className={styles.fork} viewBox="0 0 900 92" aria-hidden="true">
          <path pathLength={1} d="M450 2V22Q450 44 428 44H242Q220 44 220 66V86" />
          <path pathLength={1} d="M450 2V22Q450 44 472 44H658Q680 44 680 66V86" />
          <circle cx="220" cy="86" r="6" />
          <circle cx="680" cy="86" r="6" />
        </svg>

        <div className={styles.grid}>
          {PLANS.map((p) => (
            <PlanCard key={p.key} plan={p} onOpenDetails={setModalPlan} />
          ))}
        </div>

        {modalPlan && (
          <WhatsIncludedModal plan={modalPlan} onClose={() => setModalPlan(null)} />
        )}
      </div>
    </section>
  );
}

function WhatsIncludedModal({ plan, onClose }: { plan: Plan; onClose: () => void }) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [atEnd, setAtEnd] = useState(true);
  const [openSections, setOpenSections] = useState<Record<number, boolean>>({});

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const overflow = el.scrollHeight > el.clientHeight + 2;
    const end = el.scrollTop + el.clientHeight >= el.scrollHeight - 6;
    setAtEnd(!overflow || end);
  }, []);

  const toggleSection = useCallback((i: number) => {
    setOpenSections((s) => ({ ...s, [i]: !s[i] }));
  }, []);

  // A collapsible section changes the scroll height, so re-check the fade cue
  // across the expand/collapse animation (grid-rows transition is ~380ms).
  useEffect(() => {
    const raf = requestAnimationFrame(checkScroll);
    const t1 = window.setTimeout(checkScroll, 220);
    const t2 = window.setTimeout(checkScroll, 440);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [openSections, checkScroll]);

  useEffect(() => {
    const raf = requestAnimationFrame(checkScroll);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [checkScroll, onClose]);

  return createPortal(
    <div className={styles.wiBackdrop} onClick={onClose} role="presentation">
      <div
        className={styles.wiModal}
        role="dialog"
        aria-modal="true"
        aria-label={`What's included for ${plan.name}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className={styles.wiClose} onClick={onClose} aria-label="Close">
          ×
        </button>
        <h3 className={styles.wiTitle}>What&apos;s included</h3>
        <p className={styles.wiSub}>
          {plan.name} · {plan.price} {plan.unit}
        </p>
        <div className={styles.wiScrollWrap}>
          <div className={styles.wiScroll} ref={scrollRef} onScroll={checkScroll}>
            {plan.desc && (
              <div className={styles.wiDescBox}>
                {plan.desc.map((p, i) => (
                  <p key={i} className={p.green ? styles.wiDescGreen : undefined}>
                    {p.text}
                  </p>
                ))}
              </div>
            )}
            {plan.sections.map((sec, si) => {
              const body = (
                <>
                  {sec.lead && <div className={styles.wiLead}>{sec.lead}</div>}
                  {sec.items.map((g) => (
                    <div key={g} className={styles.feat}>
                      <span className={styles.chk}>✓</span> <span>{g}</span>
                    </div>
                  ))}
                </>
              );
              if (sec.collapsible) {
                const isOpen = Boolean(openSections[si]);
                return (
                  <div key={si} className={styles.wiSection}>
                    {sec.label && (
                      <button
                        type="button"
                        className={styles.wiToggle}
                        onClick={() => toggleSection(si)}
                        aria-expanded={isOpen}
                      >
                        <span>
                          {sec.label}
                          {sec.meta && (
                            <span className={styles.wiToggleMeta}> · {sec.meta}</span>
                          )}
                        </span>
                        <span
                          className={`${styles.wiToggleIcon} ${isOpen ? styles.open : ""}`}
                          aria-hidden
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                            <path
                              d="M6 9l6 6 6-6"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </button>
                    )}
                    <div className={`${styles.collapseBody} ${isOpen ? styles.open : ""}`}>
                      <div className={styles.collapseInner}>{body}</div>
                    </div>
                  </div>
                );
              }
              return (
                <div key={si} className={styles.wiSection}>
                  {sec.label && <div className={styles.wiSectionLabel}>{sec.label}</div>}
                  {body}
                </div>
              );
            })}
          </div>
          <div className={styles.wiFade} data-end={atEnd ? "true" : "false"} aria-hidden>
            <span className={styles.wiChev}>⌄</span>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
