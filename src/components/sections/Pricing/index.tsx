"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import styles from "./Pricing.module.css";
import { useBookingModal } from "@/components/booking/BookingProvider";

const NEON = "var(--a2-electric-neon)";
const PURPLE = "var(--a2-electric-purple)";

// All three plan CTAs now open the in-page BookingModal via useBookingModal —
// Engine routes to the "engine" Cal event, the other two route to "meeting".

const POINT = "Even if you don't work with us, we'll point you in the right direction.";
const CREDIT =
  "Our one-time projects credit toward your monthly plan.";

type Plan = {
  key: string;
  name: string;
  price: string;
  unit: string;
  desc: string;
  clarifier?: string;
  lead?: string;
  creditNote?: string;
  get: string[];
  cta: string;
  href: string;
  accent: string;
  badge: string;
  featured?: boolean;
  ctaFilled?: boolean;
};

const PLANS: Plan[] = [
  {
    key: "oneoff",
    name: "One-off Video",
    price: "$5K",
    unit: "starting price",
    desc: "You tell us the idea or give us raw footage. We make it look expensive.",
    get: [
      "We design and build your videos the A2 way.",
      "One completely edited video, yours to own and post.",
    ],
    cta: "Get Started",
    href: "",
    accent: NEON,
    badge: "ONE-TIME",
  },
  {
    key: "jumpstart",
    name: "30-Day Pilot",
    price: "$10K",
    unit: "one-time",
    desc: "We research your buyer, map out 6 months of video, and give you 3 videos to test.",
    creditNote: "100% credits to your monthly plan →",
    get: [
      "A clear content strategy built around your exact ICP",
      "3 high-impact videos you can use immediately",
      "Repeatable series concepts based on what your buyers search for",
      "A roadmap that shows how video will move pipeline",
    ],
    cta: "Start a Pilot",
    href: "",
    accent: NEON,
    badge: "ONE-TIME",
  },
  {
    key: "engine",
    name: "Video Growth Engine",
    price: "$15-40K",
    unit: "/ month",
    desc: "We run your whole video department. From creator to script to screen.",
    lead: "Everything in the 30-Day Pilot, plus:",
    // FULL 12 (original, in case we revert):
    //   "10 to 12 done-for-you videos per month (long-form + short-form cuts)",
    //   "AI-forward special effects for visuals you can't shoot with a camera",
    //   "AEO video ranking: be the first brand AI suggests to your buyers",
    //   "72-hour turnaround (most agencies take 1 to 2 weeks)",
    //   "Monthly strategy reviews where we look at what's actually converting, and double down on what's working",
    //   "A dedicated team that learns your voice and what your buyers want to hear",
    //   "Scripts engineered to move buyers from aware to ready to close",
    //   "Videos for every stage of the buyer journey, from discovery to close",
    //   "Steal what's working: we break down your competitors' best-performing videos",
    //   "1:1 executive video coaching for your leadership team",
    //   "Talent sourcing: we help you source creators for special high-stakes campaigns",
    //   "Monthly competitor video audits so you always know what's working in your space",
    get: [
      "2 to 3 done-for-you videos per week (long-form + short-form cuts)",
      "We put an on-camera creator on your brand full-time, so your video series runs even when your team doesn't have the time",
      "72-hour turnaround (most agencies take 1 to 2 weeks)",
      "AEO video ranking: be the first brand AI suggests to your buyers",
      "Full-funnel scripts that move buyers from aware to ready to close",
      "Videos mapped to every stage of the buyer journey, from discovery to close",
      "A dedicated team that learns your voice and what your buyers want to hear",
      "Monthly strategy reviews + competitor audits, so you double down on what's converting",
      "1:1 executive video coaching for your leadership team",
    ],
    cta: "See if We're a Fit",
    href: "",
    accent: PURPLE,
    badge: "MONTHLY",
    featured: true,
    ctaFilled: true,
  },
];

function PlanCard({ plan, onOpenDetails }: { plan: Plan; onOpenDetails: (plan: Plan) => void }) {
  const { open: openBooking } = useBookingModal();
  const usesBookingModal =
    plan.key === "engine" ||
    plan.key === "jumpstart" ||
    plan.key === "oneoff";
  return (
    <div
      className={`${styles.card} ${plan.featured ? styles.featured : ""}`}
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        padding: 28,
        borderTop: `3px solid ${plan.accent}`,
      }}
    >
      <span
        style={{
          alignSelf: "flex-start",
          fontSize: 10.5,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: plan.accent,
          border: `1px solid ${plan.accent}66`,
          borderRadius: 999,
          padding: "4px 10px",
          marginBottom: 14,
        }}
      >
        {plan.badge}
      </span>

      <h3 className={styles.planName} style={{ fontSize: 22 }}>
        {plan.name}
      </h3>
      <div className={styles.price} style={{ fontSize: 34 }}>
        {plan.price}
        <small>{plan.unit}</small>
      </div>
      <p className={styles.desc} style={{ margin: "10px 0 6px" }}>
        {plan.desc}
      </p>
      {/* Credit line slot — reserved on every card so the "What's included"
          rows stay aligned; only the Pilot shows text, the rest hold the space. */}
      <p
        aria-hidden={plan.creditNote ? undefined : true}
        style={{
          margin: "0 0 14px",
          fontSize: 13,
          fontWeight: 700,
          lineHeight: 1.4,
          color: NEON,
          visibility: plan.creditNote ? "visible" : "hidden",
        }}
      >
        {plan.creditNote ?? " "}
      </p>
      {plan.clarifier && (
        <p
          style={{
            margin: "0 0 18px",
            fontSize: 13.5,
            fontStyle: "italic",
            color: "rgba(255,255,255,0.55)",
            lineHeight: 1.5,
          }}
        >
          {plan.clarifier}
        </p>
      )}

      <button
        type="button"
        className={`${styles.collapseHdr} ${styles.pulse}`}
        onClick={() => onOpenDetails(plan)}
        aria-haspopup="dialog"
      >
        <h4>What&apos;s included</h4>
        <span className={styles.toggle}>+</span>
      </button>

      <div style={{ flexGrow: 1, minHeight: 20 }} />

      {usesBookingModal ? (
        <button
          type="button"
          onClick={(e) => openBooking(plan.key === "engine" ? "engine" : "meeting", e)}
          className={`${styles.cta} ${plan.ctaFilled ? styles.ctaFilled : styles.ctaOutline}`}
          style={{ marginTop: 14, marginBottom: 0, border: plan.ctaFilled ? "none" : undefined, cursor: "pointer", fontFamily: "inherit" }}
        >
          {plan.cta}
        </button>
      ) : (
        <a
          href={plan.href}
          target="_blank"
          rel="noreferrer"
          className={`${styles.cta} ${plan.ctaFilled ? styles.ctaFilled : styles.ctaOutline}`}
          style={{ marginTop: 14, marginBottom: 0 }}
        >
          {plan.cta}
        </a>
      )}
    </div>
  );
}

export default function Pricing() {
  const { open: openBooking } = useBookingModal();
  const [modalPlan, setModalPlan] = useState<Plan | null>(null);
  return (
    <section id="Pricing" className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>
          3 Ways to Work <em style={{ color: "var(--a2-aqua-teal)" }}>With Us</em>
        </h2>
        <p className={styles.intro} style={{ marginBottom: 28 }}>
          <span className={styles.introAccent}>{CREDIT}</span>
        </p>

        {/* Direction Call — free, spans the top */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            flexWrap: "wrap",
            background: "rgba(102,247,142,0.05)",
            border: "1px solid rgba(102,247,142,0.4)",
            borderLeft: `4px solid ${NEON}`,
            borderRadius: 16,
            padding: "20px 26px",
            marginBottom: 20,
          }}
        >
          <div style={{ flex: "1 1 460px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  display: "inline-block",
                  background: NEON,
                  color: "var(--a2-night-core)",
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  borderRadius: 999,
                  padding: "3px 10px",
                  fontSize: 11,
                }}
              >
                FREE
              </span>
              <h3 className={styles.planName} style={{ fontSize: 22, margin: 0 }}>
                The Video Strategy Call
              </h3>
            </div>
            <p className={styles.desc} style={{ margin: "8px 0 0", fontSize: 14.5 }}>
              {POINT}
            </p>
          </div>
          <button
            type="button"
            onClick={(e) => openBooking("meeting", e)}
            className={`${styles.cta} ${styles.ctaOutline}`}
            style={{ width: "auto", margin: 0, padding: "13px 26px", cursor: "pointer", fontFamily: "inherit" }}
          >
            Book the Call
          </button>
        </div>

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

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const overflow = el.scrollHeight > el.clientHeight + 2;
    const end = el.scrollTop + el.clientHeight >= el.scrollHeight - 6;
    setAtEnd(!overflow || end);
  }, []);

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
            {plan.lead && <div className={styles.wiLead}>{plan.lead}</div>}
            {plan.get.map((g) => (
              <div key={g} className={styles.feat}>
                <span className={styles.chk}>✓</span> <span>{g}</span>
              </div>
            ))}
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
