import styles from './Stars.module.css';

/** Minimal inline-SVG star row. Ink-colored to match the austere palette
 *  (not the third-party Judge.me yellow, which isn't Ramina's identity). */
export default function Stars({ value = 5, size = 14 }: { value?: number; size?: number }) {
  return (
    <span className={styles.row} role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 20 20"
          aria-hidden="true"
          className={styles.star}
          data-on={i < Math.round(value)}
        >
          <path d="M10 1.6l2.47 5.02 5.53.8-4 3.9.95 5.52L10 14.2l-4.95 2.64.95-5.52-4-3.9 5.53-.8z" />
        </svg>
      ))}
    </span>
  );
}
