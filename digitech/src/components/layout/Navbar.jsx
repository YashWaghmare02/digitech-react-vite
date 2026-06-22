import { useEffect, useState } from 'react';
import { navLinks } from '../../data/siteData';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const onScroll = () => {
      let current = '';
      sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 100) current = s.id;
      });
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={styles.nav}>
      <a href="#" className={styles.logo}>
        DigiTech<span className={styles.dot}>.</span>com
      </a>

      <ul className={styles.links}>
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className={activeSection === link.href.slice(1) ? styles.active : ''}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <a href="#contact" className={styles.ctaBtn}>Get Started</a>
    </nav>
  );
}
