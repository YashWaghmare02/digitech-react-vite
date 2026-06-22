import { services } from '../../data/siteData';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section id="services">
      <div className="section-inner">
        <div className="text-center" style={{ marginBottom: '1rem' }}>
          <span className="section-tag">What We Do</span>
          <h2 className="section-title">Three Pillars of <em>Digital Growth</em></h2>
          <p className="section-sub">
            We combine e-commerce expertise, performance marketing, and world-class web
            development to help businesses thrive online.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((svc) => (
            <div key={svc.title} className={styles.card}>
              <div className={styles.icon}>{svc.icon}</div>
              <h3>{svc.title}</h3>
              <p>{svc.desc}</p>
              <div className={styles.tags}>
                {svc.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
