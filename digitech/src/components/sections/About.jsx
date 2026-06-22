import { aboutFeatures, orgChart } from '../../data/siteData';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about">
      <div className="section-inner">
        <div className={styles.grid}>
          {/* Left: text */}
          <div>
            <span className="section-tag">About DigiTech</span>
            <h2 className="section-title">Built by Builders, <em>Driven by Results</em></h2>
            <p className="section-sub">
              DigiTech.com was founded with a single mission: help Indian businesses compete and win
              in the digital world. We're a full-service digital agency headquartered in Pune, with a
              passionate team of 35+ professionals across design, development, and marketing.
            </p>
            <div className={styles.features}>
              {aboutFeatures.map((f) => (
                <div key={f.title} className={styles.feature}>
                  <div className={styles.dot} />
                  <div>
                    <strong>{f.title}</strong>
                    <span>{f.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Org chart */}
          <div className={styles.orgChart}>
            <div className={styles.orgTitle}>🏢 DigiTech Company Structure</div>

            <div className={styles.orgLevel}>
              <div className={`${styles.orgCard} ${styles.ceo}`}>
                <div className={styles.orgName}>{orgChart.ceo.name}</div>
                <div className={styles.orgRole}>{orgChart.ceo.role}</div>
              </div>
            </div>
            <div className={styles.connector} />

            <div className={styles.orgLevel}>
              {orgChart.directors.map((d) => (
                <div key={d.name} className={styles.orgCard}>
                  <div className={styles.orgName}>{d.name}</div>
                  <div className={styles.orgRole}>{d.role}</div>
                </div>
              ))}
            </div>
            <div className={styles.connector} />

            <div className={`${styles.orgLevel} ${styles.wrap}`}>
              {orgChart.teams.map((t) => (
                <div key={t.name} className={styles.orgCard}>
                  <div className={styles.orgName}>{t.name}</div>
                  <div className={styles.orgRole}>{t.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
