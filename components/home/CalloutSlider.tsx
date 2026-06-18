'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { callout } from '@/lib/home';
import styles from './CalloutSlider.module.css';

const INTERVAL = 6000;

export default function CalloutSlider() {
  const [active, setActive] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!paused.current) setActive((a) => (a + 1) % callout.length);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, []);

  const isInternal = (href: string) => href.startsWith('/');

  return (
    <section
      className={styles.banner}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      aria-roledescription="carousel"
    >
      {callout.map((s, i) => (
        <div key={i} className={styles.slide} data-active={i === active} aria-hidden={i !== active}>
          <Image
            src={s.image}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className={styles.slideImg}
          />
          <span className={styles.scrim} aria-hidden="true" />
          <div className={`${styles.wrap} ${styles.content}`}>
            <h2 className={styles.headline}>
              {s.headline.split('\n').map((l, j) => (
                <span key={j}>{l}</span>
              ))}
            </h2>
            <p className={styles.body}>{s.body}</p>
            {isInternal(s.href) ? (
              <Link href={s.href} className={styles.cta} tabIndex={i === active ? 0 : -1}>
                {s.cta} <span aria-hidden="true">→</span>
              </Link>
            ) : (
              <a href={s.href} className={styles.cta} tabIndex={i === active ? 0 : -1}>
                {s.cta} <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        </div>
      ))}

      <div className={styles.dots} role="tablist" aria-label="Slides">
        {callout.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Slide ${i + 1}`}
            className={styles.dot}
            data-active={i === active}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </section>
  );
}
