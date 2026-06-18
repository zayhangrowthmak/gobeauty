'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { nav } from '@/lib/home';
import styles from './SiteNav.module.css';

const SUBLINKS: Record<string, string> = {
  'Longevity Biology': '/pages/longevity-biology',
  'Heritage Botanicals': '/pages/heritage-botanical',
};

/** Header with two states:
 *  - heroReveal + at top  → logo centered & large over the video, nav/icons hidden
 *  - scrolled (or subpage) → logo pans to the left, nav tabs + icons fade in,
 *    background turns solid. The pan/fade are pure CSS transitions on a data attr. */
export default function SiteNav({ heroReveal = false }: { heroReveal?: boolean }) {
  const [scrolled, setScrolled] = useState(!heroReveal);

  useEffect(() => {
    if (!heroReveal) return;
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [heroReveal]);

  return (
    <header className={styles.header} data-scrolled={scrolled} data-hero={heroReveal}>
      <div className={styles.bar}>
        <nav className={styles.nav} aria-label="Primary">
          {nav.map((item) => (
            <div key={item.label} className={styles.navItem}>
              {item.href ? (
                <Link href={item.href} className={styles.navLink}>
                  {item.label}
                </Link>
              ) : (
                <button type="button" className={styles.navLink}>
                  {item.label}
                  {item.items.length > 0 && <Caret />}
                </button>
              )}
              {item.items.length > 0 && (
                <div className={styles.menu}>
                  {item.items.map((sub) => {
                    const href = SUBLINKS[sub];
                    return href ? (
                      <Link key={sub} href={href} className={styles.menuLink}>
                        {sub}
                      </Link>
                    ) : (
                      <a key={sub} href="#" className={styles.menuLink}>
                        {sub}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </nav>

        <Link href="/" className={styles.logo} aria-label="GŌ Beauty home">
          <Image src="/go-logo.avif" alt="GŌ Beauty" fill priority sizes="220px" className={styles.logoImg} />
        </Link>

        <div className={styles.icons}>
          <button type="button" aria-label="Account" className={styles.icon}>
            <IconUser />
          </button>
          <button type="button" aria-label="Search" className={styles.icon}>
            <IconSearch />
          </button>
          <button type="button" aria-label="Bag" className={styles.icon}>
            <IconBag />
            <span className={styles.bagCount}>0</span>
          </button>
        </div>
      </div>
    </header>
  );
}

function Caret() {
  return (
    <svg className={styles.caret} width="9" height="6" viewBox="0 0 9 6" fill="none" aria-hidden="true">
      <path d="M1 1l3.5 3.5L8 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconUser() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3.6" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5 19.5c1.6-3.4 4.1-5 7-5s5.4 1.6 7 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
function IconSearch() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.4" stroke="currentColor" strokeWidth="1.3" />
      <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
function IconBag() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 8h12l-1 12.5H7L6 8z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
