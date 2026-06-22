import { useState } from 'react';
import { contactInfo } from '../../data/siteData';
import styles from './Contact.module.css';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', service: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <section className={styles.section} id="contact">
      <div className="section-inner">
        <div className={styles.grid}>
          {/* Left */}
          <div>
            <span className={styles.tag}>Get In Touch</span>
            <h2 className={`section-title ${styles.title}`}>
              Let's Build Something <em>Great Together</em>
            </h2>
            <p className={`section-sub ${styles.sub}`}>
              Whether you're starting from scratch or scaling up, we'd love to hear about your project.
              Fill in the form or reach out directly.
            </p>
            <div className={styles.infoList}>
              {contactInfo.map((item) => (
                <div key={item.title} className={styles.infoItem}>
                  <div className={styles.infoIcon}>{item.icon}</div>
                  <div>
                    <h5>{item.title}</h5>
                    <p>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className={styles.form}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label>Your Name</label>
                <input name="name" type="text" className={styles.input} placeholder="Rahul Sharma" onChange={handleChange} />
              </div>
              <div className={styles.formGroup}>
                <label>Email Address</label>
                <input name="email" type="email" className={styles.input} placeholder="you@company.com" onChange={handleChange} />
              </div>
            </div>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label>Phone / WhatsApp</label>
                <input name="phone" type="tel" className={styles.input} placeholder="+91 98765 43210" onChange={handleChange} />
              </div>
              <div className={styles.formGroup}>
                <label>Company Name</label>
                <input name="company" type="text" className={styles.input} placeholder="Your Startup" onChange={handleChange} />
              </div>
            </div>
            <div className={styles.formGroup}>
              <label>Service Interested In</label>
              <select name="service" className={`${styles.input} ${styles.select}`} onChange={handleChange}>
                <option value="">Select a service...</option>
                <option>E-Commerce Solutions</option>
                <option>Digital Marketing (SEO / Ads)</option>
                <option>Web / App Development</option>
                <option>Brand &amp; UI/UX Design</option>
                <option>Full Growth Package</option>
                <option>Other / Custom Requirement</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label>Tell Us About Your Project</label>
              <textarea
                name="message"
                className={styles.input}
                placeholder="Describe your goals, current challenges, and what success looks like for you..."
                onChange={handleChange}
              />
            </div>
            <button
              className={`${styles.submitBtn} ${submitted ? styles.submitted : ''}`}
              onClick={handleSubmit}
              disabled={submitted}
            >
              {submitted
                ? '✓ Message Sent! We\'ll be in touch within 4 hours.'
                : 'Send Message — We\'ll Reply Within 4 Hours →'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
