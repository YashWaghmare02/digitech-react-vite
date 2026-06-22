import { footerLinks, socialLinks } from '../../data/siteData';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>DigiTech.com</div>
            <p>Your full-service digital growth partner — e-commerce, marketing, and web development, all under one roof. Helping Indian businesses thrive online since 2020.</p>
            <div className={styles.socials}>
              {socialLinks.map((s) => (
                <a key={s.title} href="#" className={styles.socialLink} title={s.title}>{s.label}</a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} className={styles.col}>
              <h5>{heading}</h5>
              <ul>
                {links.map((link) => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <div className={styles.copy}>© 2025 DigiTech.com. All rights reserved. Made with ♥ in Pune, India.</div>
          <div className={styles.legal}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
