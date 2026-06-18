'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './Gallery.module.css';

type Img = { src: string; alt: string };

export default function Gallery({ images }: { images: Img[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className={styles.gallery}>
      <div className={styles.stage}>
        {images.map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt={img.alt}
            fill
            priority={i === 0}
            sizes="(max-width: 900px) 100vw, 52vw"
            className={styles.frame}
            data-active={i === active}
          />
        ))}
      </div>

      <div className={styles.thumbs} role="tablist" aria-label="Product images">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={img.alt}
            className={styles.thumb}
            data-active={i === active}
            onClick={() => setActive(i)}
          >
            <Image src={img.src} alt="" fill sizes="80px" />
          </button>
        ))}
      </div>
    </div>
  );
}
