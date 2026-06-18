'use client';

import { useState } from 'react';
import styles from '../../app/home.module.css';

export default function NewsletterForm() {
  const [done, setDone] = useState(false);
  return (
    <form className={styles.newsForm} onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <input
        className={styles.newsInput}
        type="email"
        required
        placeholder="Email address"
        aria-label="Email address"
      />
      <button type="submit" className={styles.newsBtn}>
        {done ? 'Welcome' : 'Sign Up'}
      </button>
    </form>
  );
}
