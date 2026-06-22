import { team } from '../../data/siteData';
import styles from './Team.module.css';

export default function Team() {
  return (
    <section className={styles.section} id="team">
      <div className="section-inner">
        <div className="text-center" style={{ marginBottom: '1rem' }}>
          <span className="section-tag">Meet the Team</span>
          <h2 className="section-title">The Minds Behind <em>DigiTech</em></h2>
          <p className="section-sub">
            A diverse team of strategists, designers, engineers, and marketers united by one passion — building things that work.
          </p>
        </div>

        <div className={styles.grid}>
          {team.map((member) => (
            <div key={member.name} className={styles.card}>
              <div className={styles.avatar}>{member.initials}</div>
              <h4>{member.name}</h4>
              <div className={styles.role}>{member.role}</div>
              <p>{member.bio}</p>
              <div className={styles.links}>
                {member.links.map((l) => (
                  <a key={l.label} href="#" className={styles.link} title={l.title}>{l.label}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
