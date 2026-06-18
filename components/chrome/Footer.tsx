import styles from './Footer.module.css';

/* Audit fixes honored here: no "Powered by Shopify", no broken TikTok link. */
const COLS = [
  { h: 'Shop', links: ['Shop All', 'Curated Sets', 'Shop by Concern', 'SKINSCORE'] },
  { h: 'Skin Longevity', links: ['What is Skin Longevity', 'Real Results', 'The System', 'FAQ'] },
  { h: 'The Brand', links: ['Our Story', 'Our Founder', 'Product Promise', 'Blog'] },
  { h: 'Care', links: ['Contact Us', 'Shipping', 'Returns', 'Privacy'] },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <span className={styles.logo}>GŌ</span>
          <p className={styles.tag}>Skin Longevity in Every Formula.</p>
        </div>
        <div className={styles.cols}>
          {COLS.map((c) => (
            <nav key={c.h} className={styles.col} aria-label={c.h}>
              <h4 className={styles.colHead}>{c.h}</h4>
              <ul>
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#">{l}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© 2026 GŌ Beauty</span>
        <span>Ancient Wisdom. Modern Science.</span>
      </div>
    </footer>
  );
}
