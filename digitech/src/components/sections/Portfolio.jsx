import { portfolio } from '../../data/siteData';
import styles from './Portfolio.module.css';

  export default function Portfolio() {
  return (
    <section id="portfolio">
      <div className="section-inner">
        <div className="text-center" style={{ marginBottom: '1rem' }}>
          <span className="section-tag">Our Work</span>
          <h2 className="section-title">Projects That <em>Speak for Themselves</em></h2>
          <p className="section-sub">A selection of work we're proud of — real results for real businesses across industries.</p>
        </div>

        <div className={styles.grid}>
          {portfolio.map((item) => (
            <div key={item.title} className={styles.card}>
              <div className={`${styles.thumb} ${styles[item.thumbClass]}`}>{item.emoji}</div>
              <div className={styles.body}>
                <div className={styles.category}>{item.category}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
                <div className={styles.result}>{item.result}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



