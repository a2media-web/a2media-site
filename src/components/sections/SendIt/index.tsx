import styles from "./SendIt.module.css";

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden>
    <path d="M8 5v14l11-7z" />
  </svg>
);

export default function SendIt() {
  return (
    <section className={styles.section} aria-labelledby="sendit-heading">
      <div className={styles.inner}>
        <h2 id="sendit-heading" className={styles.heading}>
          Just posting doesn&apos;t close deals.
        </h2>
        <p className={styles.sub}>
          Organic social helps people find you.
          <br />
          Sales videos help your reps close deals.
        </p>

        <div className={styles.grid}>
          {/* Organic social */}
          <div className={`${styles.card} ${styles.organic}`}>
            <div className={styles.mockOrganic}>
              <span className={`${styles.bar} ${styles.barWide}`} />
              <div className={styles.postCard}>
                <div className={styles.postHead}>
                  <span className={styles.postAvatar} />
                  <span className={styles.postName}>Your company</span>
                </div>
                <div className={styles.postVideo}>
                  <span className={styles.postPlay}>
                    <PlayIcon />
                  </span>
                </div>
              </div>
              <div className={styles.barRow}>
                <span className={styles.smallAvatar} />
                <span className={`${styles.bar} ${styles.barShort}`} />
              </div>
            </div>
            <div className={styles.cardFoot}>
              <span className={styles.cardTitle}>Organic social</span>
              <span className={styles.cardDesc}>Made to get you noticed.</span>
            </div>
          </div>

          <span className={styles.vs} aria-hidden>
            vs
          </span>

          {/* Sales videos */}
          <div className={`${styles.card} ${styles.featured}`}>
            <div className={styles.mockSales}>
              <div className={styles.dmCard}>
                <div className={styles.dmHead}>
                  <span className={styles.dmAvatar}>R</span>
                  <span className={styles.dmName}>Your rep</span>
                </div>
                <p className={styles.dmText}>
                  Here&apos;s a customer story you can share with the team before we all meet on Thursday.
                </p>
                <div className={styles.dmVideo}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/sales-video-still.png"
                    alt="A2 Media sales video still"
                    loading="lazy"
                    className={styles.dmThumb}
                  />
                  <span className={styles.dmPlay}>
                    <PlayIcon />
                  </span>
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
