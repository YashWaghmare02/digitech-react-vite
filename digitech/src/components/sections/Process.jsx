import { processSteps } from '../../data/siteData';
import styles from './Process.module.css';

export default function Process() {
  return (
    <section className={styles.section} style={{ padding: '80px 5%' }}>
      <div className="section-inner">
        <div className="text-center" style={{ marginBottom: '1rem' }}>
          <span className={styles.tag}>How We Work</span>
          <h2 className={`section-title ${styles.title}`}>Our <em>4-Step Process</em></h2>
          <p className={`section-sub ${styles.sub}`}>
            A battle-tested workflow that consistently delivers on time, on budget, and beyond expectations.
          </p>
        </div>

        <div className={styles.grid}>
          {processSteps.map((step) => (
            <div key={step.num} className={styles.step}>
              <div className={styles.stepNum}>{step.num}</div>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
