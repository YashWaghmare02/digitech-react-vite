import { testimonials } from '../../data/siteData';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  return (
    <section>
      <div className="section-inner">
        <div className="text-center" style={{ marginBottom: '1rem' }}>
          <span className="section-tag">Client Love</span>
          <h2 className="section-title">What Our Clients <em>Say</em></h2>
          <p className="section-sub">Don't take our word for it — here's what the people we've worked with have to say.</p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.name} className={styles.card}>
              <div className={styles.stars}>★★★★★</div>
              <p>"{t.quote}"</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.initials}</div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.company}>{t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
