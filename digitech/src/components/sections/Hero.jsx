import { heroStats, heroCards } from '../../data/siteData';
import styles from './Hero.module.css';

function HeroCard({ card }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.cardIcon}>{card.icon}</div>
        <div>
          <div className={styles.cardTitle}>{card.title}</div>
          <div className={styles.cardSub}>{card.sub}</div>
        </div>
      </div>
      <div className={styles.cardBar}>
        <div className={styles.cardFill} style={{ width: `${card.fill}%` }} />
      </div>
      <div className={styles.cardMetric}>
        <span>{card.metricLeft}</span>
        <strong>{card.metricRight}</strong>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.heroBg} />
      <div className={styles.heroGrid} />

      <div className={styles.inner}>
        {/* Left: text */}
        <div>
          <div className={styles.badge}>
            <span className={styles.dot} />
            Trusted by 500+ businesses across India
          </div>

          <h1>
            We Build, Market &amp; Grow Your{' '}
            <em>Digital Empire</em>
          </h1>

          <p>
            DigiTech.com is your all-in-one digital growth partner — from blazing-fast
            e-commerce stores to result-driven marketing campaigns and stunning web experiences.
          </p>

          <div className={styles.btns}>
            <a href="#contact" className={styles.btnPrimary}>Start Your Project →</a>
            <a href="#portfolio" className={styles.btnOutline}>See Our Work</a>
          </div>

          <div className={styles.stats}>
            {heroStats.map((s) => (
              <div key={s.label}>
                <div className={styles.statNum}>{s.num}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: cards */}
        <div className={styles.visual}>
          {heroCards.map((card) => (
            <HeroCard key={card.title} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
