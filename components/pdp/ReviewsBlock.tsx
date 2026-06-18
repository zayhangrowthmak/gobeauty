import Stars from '../ui/Stars';
import { socialProof } from '@/lib/product';
import styles from './ReviewsBlock.module.css';

/** Surfaces the trapped review equity. Only the verbatim live quote is shown —
 *  no invented testimonials. Aggregate count is brand-wide (554+). */
export default function ReviewsBlock() {
  const h = socialProof.highlight;
  return (
    <section id="reviews" className={styles.section}>
      <div className={styles.summary}>
        <div className={styles.score}>
          <span className={styles.scoreNum}>{h.stars.toFixed(1)}</span>
          <Stars value={h.stars} size={18} />
          <span className={styles.count}>{socialProof.totalReviews}+ verified reviews</span>
        </div>
        <p className={styles.summaryNote}>
          Across the GŌ Beauty ritual, {socialProof.totalReviews}+ verified buyers have shared their
          results. Here is one, in her words.
        </p>
      </div>

      <figure className={styles.feature}>
        <Stars value={h.stars} size={16} />
        <blockquote className={styles.quote}>“{h.quote}”</blockquote>
        <figcaption className={styles.author}>{h.author}</figcaption>
      </figure>

      <a href="#reviews" className={styles.all}>
        Read all {socialProof.totalReviews}+ reviews
        <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}
