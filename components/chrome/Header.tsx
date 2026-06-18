import Link from 'next/link';
import styles from './Header.module.css';

const NAV = ['Shop', 'Skin Longevity', 'The Ingredients', 'The Brand'];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <nav className={styles.nav} aria-label="Primary">
          {NAV.map((n) => (
            <a key={n} href="#" className={styles.link}>
              {n}
            </a>
          ))}
        </nav>

        <Link href="/" className={styles.logo} aria-label="GŌ Beauty home">
          GŌ
        </Link>

        <div className={styles.utils}>
          <Link href="/skinscore" className={styles.score}>
            SKINSCORE
          </Link>
          <button type="button" className={styles.bag} aria-label="Bag">
            Bag<span className={styles.bagCount}>0</span>
          </button>
        </div>
      </div>
    </header>
  );
}
