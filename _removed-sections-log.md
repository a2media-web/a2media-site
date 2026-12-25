# Removed sections log — 2026-12-25

Two sections were pulled from the homepage at Ademola's request. Everything needed
to bring them back is captured here. Nothing was hard-deleted: the component files
and CSS still live in the repo; they're just unwired or the markup is parked below.

---

## 1. "Without / With a Video Engine" morph (StickyCurtain)

**What it was:** the tall (320vh) sticky crossfade that faded from a red
"Without a Video Engine / Every month you're spending more and closing less" panel
with a scrolling pain ticker, into a "With a Video Engine / Deals move 30-50% faster"
panel with a "See the proof" scroll cue. ~3 screens of scrolling.

**Why removed:** repetitive — restated the "you tried video, it sucked" /
"close deals up to 50% faster" message the page already makes elsewhere.

**KEPT (still live):** the Case Studies panel + click-to-open modals (PartnerHacker,
Reveal, Okta) that were built into the same `StickyCurtain` component. Only the morph
was removed; `#Studies` / `.panelArea` and `StoryModal` are untouched.

**What changed in `src/components/sections/StickyCurtain/index.tsx`:**
- Import trimmed: `TICKER` and `range` dropped (now `import { STUDIES, type Study }`).
- Removed `morphRef`, the `progress` state, the scroll-listener `useEffect`, and the
  `failOpacity` / `successOpacity` calculations.
- Removed the entire `<div className={styles.morphArea}>…</div>` JSX block (below).

**Still present for easy restore:**
- The morph CSS (`.morphArea`, `.morphSticky`, `.failLayer`, `.ticker*`, `.successLayer`,
  `.proofCue`, `.scrollArrow`, `@keyframes scroll/arrowBounce/headingSuccessFlow`, etc.)
  is still in `StickyCurtain.module.css` — dead but intact.
- `TICKER` is still exported from `src/components/sections/StoryScroll/_shared.ts`.

**To restore:** put the import back to
`import { STUDIES, TICKER, range, type Study } from "../StoryScroll/_shared";`,
re-add the removed state/effect/opacity lines, and paste the JSX block back in as the
first child of `<section className={styles.section}>`.

### Removed JS (state + effect + opacities)
```tsx
const morphRef = useRef<HTMLDivElement>(null);
const [progress, setProgress] = useState(0);
// …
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
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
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
```

### Removed JSX (the morph)
```tsx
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
```

---

## 2. "Our Clients Love Us" (ClientTestimonials) — 3 written quotes above pricing

**Why removed:** "Our Customers Love Us" (the `Testimonials` section with real faces +
video via Senja) sits shortly after and is stronger social proof.

**What changed:** removed the `import ClientTestimonials` line and the
`<ClientTestimonials />` usage from `src/app/page.tsx`. The component file at
`src/components/sections/ClientTestimonials/` is left in place (dormant), so this is
fully reversible by re-adding those two lines.

**Okta quote preserved:** Greg Mares (Okta) was moved up into the `Guide` section's
testimonial grid (near the top of the page) so the Okta name isn't lost. Added as the
first card in `TESTIMONIALS` in `src/components/sections/Guide/index.tsx`; the grid was
widened from 3 to 4 columns (2×2 on tablet, 1 on mobile).

**To restore:** re-add to `src/app/page.tsx`:
`import ClientTestimonials from "@/components/sections/ClientTestimonials";`
and `<ClientTestimonials />` between `<Team />`/`<ComparisonTable />` and `<Pricing />`.
If restoring, consider removing the Okta card from `Guide` to avoid duplication.

### The three quotes (also preserved in the dormant component file)
1. **Greg Mares — Senior Media Specialist, Okta** *(moved to Guide)*
   > We saw record YouTube numbers in our first month with a2. They helped us create
   > explainer videos, short-form content, and event assets. The team is fast, clear,
   > and genuinely fun to work with. Best video partner we've had in SaaS.
   avatar: `https://cdn.prod.website-files.com/64bfb907363259218e796320/67f4361b3999513c9390d815_1712899620456-p-130x130q80.jpeg`

2. **Andrew Jones — Director of Marketing, LABL** *(not carried over)*
   > Easily the best video team I've worked with. World-class work, insane turnaround
   > times, and great communication. The team really cares about us and our goals.
   > Feels like working with partners, not vendors.
   avatar: `https://cdn.prod.website-files.com/64bfb907363259218e796320/67f4361bd1a25ac6d5020c62_1700705120887-p-130x130q80.jpeg`

3. **Shawnie Hamer — Director of Brand & Content, Crossbeam** *(not carried over)*
   > A2 Media turns raw ideas into high-performing content that lands. They're creative,
   > strategic, and a blast to work with. Every project has been smooth, fast, and
   > impactful. Nobody does B2B video better.
   avatar: `https://cdn.prod.website-files.com/64bfb907363259218e796320/67f4361b24f74f27e5a2a996_1719406706007-p-130x130q80.jpeg`

---

## 3. Closing quote (TrailingTestimonial) — Abtine Monavvari, after the final CTA

**Why removed:** part of the cohesive-colour redesign (Dec 2026). The page now ends
final CTA, then footer.

**What changed:** removed the `import TrailingTestimonial` line and the
`<TrailingTestimonial />` usage from `src/app/page.tsx`. The component file at
`src/components/sections/TrailingTestimonial/` is left in place (dormant).

**To restore:** re-add to `src/app/page.tsx`:
`import TrailingTestimonial from "@/components/sections/TrailingTestimonial";`
and `<TrailingTestimonial />` between `<FinalCTA />` and `<Footer />`. It would need a
navy or light restyle to sit between two navy sections.

### The quote (also preserved in the dormant component file)
**Abtine Monavvari — CEO, Entries**
> A2 Media is in a league of its own. I thought I was done with agencies but the team at
> A2 absolutely knocked our launch videos out of the park. My calendar has been full for
> weeks. Can't recommend them enough.
