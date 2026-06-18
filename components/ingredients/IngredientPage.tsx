import Image from 'next/image';
import Link from 'next/link';
import SiteNav from '@/components/chrome/SiteNav';
import Footer from '@/components/chrome/Footer';
import Reveal from '@/components/ui/Reveal';
import IngredientBlock from './IngredientBlock';
import type { IngredientPageData } from '@/lib/ingredients';
import styles from './IngredientPage.module.css';

export default function IngredientPage({ data }: { data: IngredientPageData }) {
  return (
    <div className={styles.page}>
      <SiteNav />

      <main>
        {/* ── HERO ── */}
        <section className={styles.hero}>
          <Image
            src={data.hero}
            alt=""
            fill
            priority
            sizes="100vw"
            className={styles.heroImg}
          />
          <span className={styles.heroScrim} aria-hidden="true" />
          <div className={styles.heroInner}>
            <p className={`eyebrow ${styles.heroEyebrow}`}>The Ingredients</p>
            <h1 className={styles.heroTitle}>{data.title}</h1>
            <p className={styles.heroSub}>{data.subtitle}</p>
          </div>
        </section>

        {/* ── INTRO ── */}
        <section className={styles.introWrap}>
          <Reveal className={styles.intro}>
            <p className={styles.introCount}>{data.items.length} ingredients</p>
            <p className={styles.introText}>{data.intro}</p>
            <Link href="/#line" className={styles.introCta}>
              Discover the Full Line <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </section>

        {/* ── NAME MARQUEE divider ── */}
        <div className={styles.nameMarquee} aria-hidden="true">
          <div className={styles.nameTrack}>
            {[...data.items, ...data.items].map((it, i) => (
              <span key={i} className={styles.nameItem}>
                {it.name.replace(/\s*\([^)]*\)/g, '')}
              </span>
            ))}
          </div>
        </div>

        {/* ── INGREDIENT FLOW (two-column editorial masonry) ── */}
        <section className={styles.flowWrap}>
          <div className={styles.flow}>
            <div className={styles.col}>
              {data.items.map((it, i) => (
                <IngredientBlock key={`l-${it.name}`} kind={i % 2 === 0 ? 'image' : 'text'} item={it} index={i} />
              ))}
            </div>
            <div className={styles.col}>
              {data.items.map((it, i) => (
                <IngredientBlock key={`r-${it.name}`} kind={i % 2 === 0 ? 'text' : 'image'} item={it} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ── CLOSING CTA ── */}
        <section className={styles.closer}>
          <Reveal className={styles.closerInner}>
            <p className="eyebrow" style={{ color: 'var(--coral)' }}>
              Skin Longevity in Every Formula
            </p>
            <h2 className={styles.closerTitle}>Every active, in one ritual.</h2>
            <p className={styles.closerText}>
              These ingredients don&rsquo;t work alone — they&rsquo;re layered across the three-step
              ritual worn by every participant in our 60-day study.
            </p>
            <Link href="/#line" className={styles.closerCta}>
              Discover the Full Line
            </Link>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
