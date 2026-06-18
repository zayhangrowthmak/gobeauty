import { hero } from '@/lib/home';
import styles from './Hero.module.css';

export default function Hero() {
  const src = `https://player.vimeo.com/video/${hero.vimeoId}?autoplay=1&loop=1&muted=1&background=1`;
  return (
    <section className={styles.hero}>
      <div className={styles.video}>
        <iframe
          src={src}
          title="GŌ Beauty"
          allow="autoplay; fullscreen"
          frameBorder="0"
          aria-hidden="true"
          tabIndex={-1}
        />
      </div>
      <div className={styles.scrim} aria-hidden="true" />

      {/* The film carries the headline; keep an accessible H1 for SEO only. */}
      <h1 className={styles.srOnly}>{hero.headline}</h1>

      <span className={styles.scroll} aria-hidden="true">
        <span className={styles.scrollLine} />
      </span>
    </section>
  );
}
