import styles from "./MeetTheTeam.module.css";

const TEAM = [
  {
    name: "Ademola",
    role: "Founder & CMO",
    img: "/team/ademola.png",
    cred: "9 yrs in B2B SaaS",
    blurb:
      "Sets the strategy and buyer thesis behind every video. He's built content engines that turn founder-led video into pipeline.",
  },
  {
    name: "Patricio",
    role: "Chief Creative Officer",
    img: "/team/patricio.png",
    cred: "100+ brand films",
    blurb:
      "Directs the creative from concept to final frame. A decade turning dry B2B topics into video people actually finish.",
  },
  {
    name: "Kim",
    role: "Operations Lead",
    img: "/team/kim.png",
    cred: "72-hr turnaround",
    blurb:
      "Runs the pipeline so 2 to 4 videos ship every week, on time, without you chasing anyone.",
  },
  {
    name: "Jenna",
    role: "Lead Creative Director",
    img: "/team/jenna.png",
    cred: "50M+ views shaped",
    blurb:
      "Writes the scripts and story so videos move buyers, not just views. Former short-form strategist.",
  },
];

export default function MeetTheTeam() {
  return (
    <section id="meet-the-team" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Meet the team</p>
        <h2 className={styles.heading}>
          A senior team, <em>not a junior handoff.</em>
        </h2>
        <p className={styles.sub}>
          The four leads below run your account directly, backed by a bench of 7
          specialist editors. No junior desk, no account-manager telephone game.
        </p>

        <div className={styles.row}>
          {TEAM.map((m) => (
            <div key={m.name} className={styles.person}>
              <div className={styles.ring}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.photo} src={m.img} alt={m.name} />
              </div>
              <div className={styles.name}>{m.name}</div>
              <div className={styles.role}>{m.role}</div>
              <span className={styles.cred}>{m.cred}</span>
              <p className={styles.blurb}>{m.blurb}</p>
            </div>
          ))}
        </div>

        <div className={styles.proof}>
          <p className={styles.proofLine}>
            The same team behind{" "}
            <strong>$600K in video-attributed revenue</strong> and{" "}
            <strong>40% faster close cycles</strong> for our clients.
          </p>
          <p className={styles.bridge}>
            Here are the two ways to put them on your content.
          </p>
        </div>
      </div>
    </section>
  );
}
