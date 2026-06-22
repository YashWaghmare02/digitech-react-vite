import { stats } from '../../data/siteData';
import styles from './Stats.module.css';

export default function Stats() {
  return (
    <section className={styles.section} style={{ padding: '70px 5%' }}>
      <div className="section-inner">
        <div className={styles.grid}>
          {stats.map((s) => (
            <div key={s.label} className={styles.item}>
              <div className={styles.num}>{s.num}</div>
              <div className={styles.label}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
