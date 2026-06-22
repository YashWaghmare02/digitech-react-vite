import { pricingPlans } from '../../data/siteData';
import styles from './Pricing.module.css';

export default function Pricing() {
  return (
    <section className={styles.section} id="pricing">
      <div className="section-inner">
        <div className="text-center" style={{ marginBottom: '1rem' }}>
          <span className="section-tag">Pricing</span>
          <h2 className="section-title">Transparent Plans, <em>Real Value</em></h2>
          <p className="section-sub">Choose the plan that fits your stage of growth — or talk to us for a fully custom package.</p>
        </div>

        <div className={styles.grid}>
          {pricingPlans.map((plan) => (
            <div key={plan.tier} className={`${styles.card} ${plan.featured ? styles.featured : ''}`}>
              {plan.badge && <div className={styles.badge}>{plan.badge}</div>}
              <div className={styles.tier}>{plan.tier}</div>
              <div className={styles.price}><sup>₹</sup>{plan.price}<sub>{plan.period}</sub></div>
              <div className={styles.desc}>{plan.desc}</div>
              <ul className={styles.features}>
                {plan.features.map((f) => (
                  <li key={f}>
                    <div className={styles.check}>✓</div>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`${styles.btn} ${plan.featured ? styles.btnSolid : styles.btnOutline}`}
              >
                {plan.btnLabel}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
