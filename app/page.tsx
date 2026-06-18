import Link from 'next/link';
import Image from 'next/image';
import SiteNav from '@/components/chrome/SiteNav';
import Footer from '@/components/chrome/Footer';
import Hero from '@/components/home/Hero';
import RealResults from '@/components/home/RealResults';
import CalloutSlider from '@/components/home/CalloutSlider';
import NewsletterForm from '@/components/home/NewsletterForm';
import Reveal from '@/components/ui/Reveal';
import { promise, ritualSteps, science, badges, line, instagram } from '@/lib/home';
import styles from './home.module.css';

const money = (n: number) => `$${n}`;

function PromiseIcon({ name }: { name: string }) {
  const c = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (name === 'drop')
    return (
      <svg width="34" height="34" viewBox="0 0 32 32" {...c}>
        <path d="M16 4c4.5 6 8 9.6 8 14a8 8 0 0 1-16 0c0-4.4 3.5-8 8-14z" />
        <path d="M12.5 18a3.5 3.5 0 0 0 3.5 3.5" />
      </svg>
    );
  if (name === 'trend')
    return (
      <svg width="34" height="34" viewBox="0 0 32 32" {...c}>
        <rect x="4" y="5" width="24" height="22" rx="1.5" />
        <path d="M9 20l5-5 3 3 6-7" />
        <path d="M23 11h-3.4M23 11v3.4" />
      </svg>
    );
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" {...c}>
      <path d="M16 4l9 3v7c0 6-4 10-9 13-5-3-9-7-9-13V7z" />
      <path d="M12 15.5l3 3 5-6" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <SiteNav heroReveal />

      <main className={styles.main}>
        <Hero />

        {/* ── Intro: statement + three benefit cards (live-matched, my touch) ── */}
        <section className={`${styles.wrap} ${styles.intro}`}>
          <Reveal className={styles.introHead}>
            <h2 className={styles.introTitle}>
              Skin Longevity
              <br />
              in Every Formula
            </h2>
            <p className={styles.introLede}>{promise.sub}</p>
          </Reveal>

          <Reveal className={styles.benefits}>
            {promise.points.map((p) => (
              <article key={p.k} className={styles.benefit}>
                <span className={styles.benefitNum}>{p.k}.</span>
                <h3 className={styles.benefitTitle}>
                  {p.t.split('\n').map((line, i) => (
                    <span key={i}>{line}</span>
                  ))}
                </h3>
                <p className={styles.benefitDesc}>{p.d}</p>
                <span className={styles.benefitIcon} aria-hidden="true">
                  <PromiseIcon name={p.icon} />
                </span>
              </article>
            ))}
          </Reveal>

          <Reveal className={styles.introFoot}>
            <a href="#line" className={styles.introLink}>
              Discover the Full Line <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </section>

        {/* ── Real People. Real Results. ── */}
        <div className={styles.ivory}>
          <RealResults />
        </div>

        {/* ── The 3-Step Ritual ── */}
        <section className={`${styles.wrap} ${styles.section}`}>
          <Reveal className={styles.head}>
            <p className="eyebrow" style={{ color: 'var(--coral)' }}>
              The 3-Step Ritual
            </p>
            <h2>Six formulas. One ritual.</h2>
            <p className={styles.headNote}>
              Night repair, morning protection, all-day barrier strength — the regimen worn by every
              participant in the 60-day study.
            </p>
          </Reveal>
          <Reveal className={styles.ritual}>
            {ritualSteps.map((s) => {
              const Card = (
                <>
                  <div className={styles.ritualMedia}>
                    <Image src={s.image} alt={s.title} fill sizes="(max-width:640px) 100vw, 33vw" />
                    <span className={styles.ritualStep}>{s.step}</span>
                  </div>
                  <div className={styles.ritualBody}>
                    <h3 className={styles.ritualTitle}>{s.title}</h3>
                    <p className={styles.ritualNote}>{s.note}</p>
                  </div>
                </>
              );
              return s.internal ? (
                <Link key={s.title} href={s.internal} className={styles.ritualCard}>
                  {Card}
                </Link>
              ) : (
                <div key={s.title} className={styles.ritualCard}>
                  {Card}
                </div>
              );
            })}
          </Reveal>
        </section>

        {/* ── The Science of Staying Vital (brand-story split) ── */}
        <section className={styles.science}>
          <Reveal className={styles.scienceText}>
            <h2 className={styles.scienceTitle}>
              {science.title.split('\n').map((l, i) => (
                <span key={i}>{l}</span>
              ))}
            </h2>
            <p className={styles.scienceBody}>{science.body}</p>
            <a href={science.href} className={styles.scienceCta}>
              {science.cta}
            </a>
          </Reveal>
          <div className={styles.scienceMedia}>
            <Image
              src={science.image}
              alt="GŌ Beauty — the science of skin longevity"
              fill
              sizes="(max-width: 900px) 100vw, 52vw"
              className={styles.scienceImg}
            />
          </div>
        </section>

        {/* ── Trust badges ── */}
        <section className={styles.badgesBand}>
          <Reveal className={styles.badges}>
            {badges.map((b) => (
              <span key={b.alt} className={styles.badge}>
                <Image src={b.src} alt={b.alt} width={132} height={132} />
              </span>
            ))}
          </Reveal>
        </section>

        {/* ── The full line ── */}
        <section id="line" className={`${styles.wrap} ${styles.section}`}>
          <Reveal className={styles.head}>
            <p className="eyebrow" style={{ color: 'var(--coral)' }}>
              The full line
            </p>
            <h2>Discover the Full Line.</h2>
          </Reveal>
          <Reveal className={styles.line}>
            {line.map((p) => (
              <Link key={p.title} href={p.href} className={styles.card}>
                <div className={styles.cardMedia}>
                  <Image src={p.image} alt={p.title} fill sizes="(max-width:640px) 50vw, 33vw" className={styles.cardImg} />
                  <Image src={p.hover} alt="" fill sizes="(max-width:640px) 50vw, 33vw" className={styles.cardImgHover} />
                </div>
                <div className={styles.cardBody}>
                  <div>
                    <h3 className={styles.cardTitle}>{p.title}</h3>
                    <p className={styles.cardSub}>{p.sub}</p>
                  </div>
                  <span className={styles.cardPrice}>{money(p.price)}</span>
                </div>
              </Link>
            ))}
          </Reveal>
        </section>

        {/* ── SKINSCORE band ── */}
        <section className={styles.ink}>
          <Reveal className={styles.scoreBand}>
            <p className="eyebrow" style={{ color: 'var(--coral)' }}>
              GŌ SkinScore
            </p>
            <h2>Find your ritual in 60 seconds.</h2>
            <p>
              A free AI skin analysis scores your skin across eight dimensions and builds a
              personalized three-step ritual — with 15% off your first order.
            </p>
            <Link href="/skinscore" className={styles.scoreCta}>
              Take the SkinScore
            </Link>
          </Reveal>
        </section>

        {/* ── Closing callout slider (auto-rotating) ── */}
        <CalloutSlider />

        {/* ── Newsletter ── */}
        <Reveal className={styles.news}>
          <p className="eyebrow" style={{ color: 'var(--coral)' }}>
            Join the Skin Longevity Movement
          </p>
          <h2 style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.4rem)', marginTop: 14 }}>
            Rituals, science &amp; early access.
          </h2>
          <NewsletterForm />
        </Reveal>

        {/* ── @GŌBEAUTY — continuous Instagram marquee ── */}
        <a
          href="https://www.instagram.com/gobeauty"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.igHandle}
        >
          @GŌBEAUTY
        </a>
        <div className={styles.marquee} aria-label="GŌ Beauty on Instagram">
          <div className={styles.track}>
            {[...instagram, ...instagram].map((src, i) => (
              <a
                key={i}
                href="https://www.instagram.com/gobeauty"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.frame}
                aria-label="GŌ Beauty on Instagram"
              >
                <Image src={src} alt="" fill sizes="320px" className={styles.frameImg} />
              </a>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
