import styles from "./Guide.module.css";

const TESTIMONIALS = [
  {
    quote:
      "Very few people understand video and marketing as much as A2 Media. They are one of the best agencies out there, they don't just produce, they think strategically about every piece of content.",
    name: "Tobi Oluwole",
    role: "CEO, Magnate · 300K+ LinkedIn Followers",
    avatar:
      "https://cdn.prod.website-files.com/64bfb907363259218e796320/68a31f15cb721ef5a93c8741_zobi1kSGMj5s0f0ZI8vLyfW2jw.jpeg",
  },
  {
    quote:
      "A2 Media is one of the best video agencies we've ever worked with. They understood our product, our audience, and delivered content that actually moved the needle for our marketing.",
    name: "Madeleine Work",
    role: "Sr. Product Marketing Manager, Chili Piper",
    avatar:
      "https://cdn.prod.website-files.com/64bfb907363259218e796320/68ffe07880d0ae5c085ec9e1_1758139797919.png",
  },
  {
    quote:
      "I've worked with the A2 Media team at two different companies now and they're just great people to work with. They rolled with my shifting priorities and got video content out the door super fast.",
    name: "Chelsea Lassen",
    role: "Director of Content, Comms & Storytelling, Cority",
    avatar: "/cority-chelsea-lassen.webp",
  },
];

export default function Guide() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>
          We know what it&apos;s like to spend $50K
          <span className={styles.accent} style={{ color: "var(--a2-aqua-teal)" }}>on a video that makes&nbsp;$0.</span>
        </h2>
        <p className={styles.lead}>
          Most videos look incredible, but end up doing nothing.
        </p>

        <ul className={styles.failList}>
          <li className={styles.failRow}>
            <span className={styles.failNum} aria-hidden>
              01
            </span>
            <span>Sales can&apos;t send it to prospects</span>
          </li>
          <li className={styles.failRow}>
            <span className={styles.failNum} aria-hidden>
              02
            </span>
            <span>Marketing can&apos;t convert customers with it</span>
          </li>
          <li className={styles.failRow}>
            <span className={styles.failNum} aria-hidden>
              03
            </span>
            <span>It never influences pipeline</span>
          </li>
        </ul>

        <p className={styles.bridge}>So we built A2 Media differently.</p>
        <p className={styles.leadQ}>
          Every video we make starts with one question:
        </p>
        <p className={styles.bodyEmphasis}>
          &ldquo;will this actually move someone closer to buying?&rdquo;
        </p>

        <div className={styles.tGrid}>
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className={styles.tCard}>
              <p className={styles.tQuote}>&ldquo;{t.quote}&rdquo;</p>
              <div className={styles.tAuthor}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.tAvatar} src={t.avatar} alt={t.name} />
                <div>
                  <div className={styles.tName}>{t.name}</div>
                  <div className={styles.tRole}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <figure className={styles.pullWrap}>
          <div className={styles.pullMark} aria-hidden>&ldquo;</div>
          <blockquote className={styles.pullQuote}>
            Working WITH the A2Media team is exactly how I&apos;d describe it.
            They helped us frame our message and tell our story the right way.
            Vendors take orders. Partners make you better.
          </blockquote>
          <figcaption className={styles.pullAuthor}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.pullAvatar} src="/jim.jpeg" alt="Jim Ternyila" />
            <div>
              <div className={styles.tName}>Jim Ternyila</div>
              <div className={styles.tRole}>US General Manager, Infinite Lambda</div>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
