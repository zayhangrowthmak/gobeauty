import Image from 'next/image';
import { founder } from '@/lib/product';
import styles from './FounderNote.module.css';

export default function FounderNote() {
  return (
    <section className={styles.section}>
      <div className={styles.media}>
        <Image
          src={founder.portrait}
          alt="GŌ Beauty botanical motif"
          fill
          sizes="(max-width:900px) 100vw, 44vw"
          className={styles.img}
        />
      </div>
      <div className={styles.body}>
        <p className="eyebrow" style={{ color: 'var(--coral)' }}>
          From our founder
        </p>
        <blockquote className={styles.quote}>“{founder.quote}”</blockquote>
        <p className={styles.attr}>
          <span className={styles.name}>{founder.name}</span>
          <span className={styles.role}>{founder.role}</span>
        </p>
        <p className={styles.note}>
          Ancient wisdom. Modern science. Every formula is built to protect what time gradually
          weakens — not to chase what it has already done.
        </p>
      </div>
    </section>
  );
}
