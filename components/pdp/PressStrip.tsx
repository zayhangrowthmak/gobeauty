import { press } from '@/lib/product';
import styles from './PressStrip.module.css';

/** "As Seen In" — set in the display face as quiet wordmarks rather than
 *  mismatched logo PNGs, so it inherits Ramina's type treatment exactly. */
export default function PressStrip() {
  return (
    <section className={styles.strip} aria-label="Press features">
      <span className={styles.label}>As seen in</span>
      <ul className={styles.list}>
        {press.map((name) => (
          <li key={name} className={styles.item}>
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}
