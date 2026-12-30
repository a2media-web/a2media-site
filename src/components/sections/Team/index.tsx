"use client";

import { useRef } from "react";
import { useArrive, WHOLE_IN_VIEW } from "../_shared/useArrive";
import styles from "./Team.module.css";

// Real roster + photos from the onboarding doc (public/team/*). Titles + blurbs
// per Ademola.
type Person = { name: string; role: string; blurb: string; photo?: string };

const TEAM: Person[] = [
  {
    name: "Patricio",
    role: "Chief Creative Officer",
    blurb: "20+ years in video. From feature films and music videos to product launches.",
    photo: "/team/patricio.png",
  },
  {
    name: "Kim",
    role: "Operations Lead",
    blurb: "10+ years in project management. Keeps every project moving from start to finish.",
    photo: "/team/kim.png",
  },
  {
    name: "Jenna",
    role: "Creative Director",
    blurb: "3+ years in video. Worked with 100+ founders to generate leads using video.",
    photo: "/team/jenna.png",
  },
];

const CDN = "https://cdn.prod.website-files.com/64bfb907363259218e796320";
const CREATORS = [
  `${CDN}/685583659fd2cbacac97456d_will-smith-new-headshot-credit-lorenzo-agius_wide-e7290985cc97649f61eb4c28e84d6b272f69202d.jpg`,
  `${CDN}/685575c9a91573d1c350f372_Steven-Bartlett-Crop-3.png`,
  `${CDN}/6855796f57835e2853587700_Ali_Abdaal_m3ulli.jpg`,
];

// Dealt in once, when the card is on screen. Each card watches for itself, so
// where they wrap onto more rows each row waits for its own turn. The li stays
// put and is what gets watched; only the card inside it moves.
function TeamCard({ person: p }: { person: Person }) {
  const ref = useRef<HTMLLIElement>(null);
  useArrive(ref, styles.armed, styles.dealt, WHOLE_IN_VIEW);

  return (
    <li ref={ref} className={styles.slot}>
      <div className={styles.person}>
        {p.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={styles.avatar} src={p.photo} alt="" loading="lazy" />
        ) : (
          <span className={styles.avatar} aria-hidden="true">
            {p.name[0]}
          </span>
        )}
        <span className={styles.name}>{p.name}</span>
        <span className={styles.role}>{p.role}</span>
        <span className={styles.blurb}>{p.blurb}</span>
      </div>
    </li>
  );
}

export default function Team() {
  return (
    <section id="team" className={`${styles.section} a2-flush`} aria-labelledby="team-heading">
      <div className={styles.inner}>
        <h2 id="team-heading" className={styles.title}>Meet the Team</h2>
        <div className={styles.columns}>
          <div className={styles.founderWrap}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.founder} src="/ademola.png" alt="Ademola, founder of A2 Media" loading="lazy" />
            <span className={styles.founderTag}>Ademola</span>
          </div>
          <div className={styles.text}>
            <h3 className={styles.heading}>
              From card tricks{" "}
              <span className={`a2-serif ${styles.deals}`}>to closed deals.</span>
            </h3>
            <p className={styles.bio}>
              I&apos;m Ademola, founder of A2 Media. I spent 20 years as a professional card magician, where the
              whole job was holding attention and suspending disbelief. Now I use my powers of deception for good.
            </p>
            <ul className={styles.team}>
              {TEAM.map((p) => (
                <TeamCard key={p.name} person={p} />
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.strip}>
          <span className={styles.faces}>
            {CREATORS.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" loading="lazy" />
            ))}
          </span>
          <p>
            <span className={styles.rainbow}>Plus 7 editors</span>{" "}
            who&apos;ve worked with big names like Will Smith, Steven Bartlett and Ali Abdaal.
          </p>
        </div>
      </div>
    </section>
  );
}
