import styles from "./Team.module.css";

// Real roster + photos from the onboarding doc (public/team/*). Titles can be
// swapped — confirm with Ademola before this goes live.
const TEAM: { name: string; role: string; photo?: string }[] = [
  { name: "Patricio", role: "Chief Creative Officer", photo: "/team/patricio.png" },
  { name: "Kim", role: "Operations Lead", photo: "/team/kim.png" },
  { name: "Jenna", role: "Lead Creative Director", photo: "/team/jenna.png" },
];

// The specialist editors on the bench, beyond the named leads above.
const BENCH_COUNT = 7;

const CDN = "https://cdn.prod.website-files.com/64bfb907363259218e796320";
const CREATORS = [
  `${CDN}/685583659fd2cbacac97456d_will-smith-new-headshot-credit-lorenzo-agius_wide-e7290985cc97649f61eb4c28e84d6b272f69202d.jpg`,
  `${CDN}/685575c9a91573d1c350f372_Steven-Bartlett-Crop-3.png`,
  `${CDN}/6855796f57835e2853587700_Ali_Abdaal_m3ulli.jpg`,
];

export default function Team() {
  return (
    <section id="team" className={styles.section} aria-labelledby="team-heading">
      <div className={styles.inner}>
        <div className={styles.columns}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.founder} src="/ademola.png" alt="Ademola, founder of A2 Media" loading="lazy" />
          <div>
            <p className={styles.eyebrow}>Who you&apos;ll actually work with</p>
            <h2 id="team-heading" className={styles.heading}>
              From card tricks to closed deals.
            </h2>
            <p className={styles.bio}>
              I&apos;m Ademola, founder of A2 Media. I used to be a professional card magician, so holding attention was
              the job. Now my team and I do it for B2B SaaS companies. I also speak Japanese.
            </p>
            <ul className={styles.team}>
              {TEAM.map((p) => (
                <li key={p.name} className={styles.person}>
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
                </li>
              ))}
              <li className={`${styles.person} ${styles.moreTile}`}>
                <span className={styles.avatar} aria-hidden="true">
                  +{BENCH_COUNT}
                </span>
                <span className={styles.name}>{BENCH_COUNT} specialists</span>
                <span className={styles.role}>Editors on the bench</span>
              </li>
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
          <p>Plus editors who&apos;ve worked with Will Smith, Steven Bartlett and Ali Abdaal.</p>
        </div>
      </div>
    </section>
  );
}
