import { getTranslations, getLocale } from 'next-intl/server';
import Link from 'next/link';
import Icon from '@/components/icons/Icon';
import SectionDivider from '@/components/SectionDivider';
import { pageMetadata } from '@/lib/seo/metadata';
import PageJsonLd from '@/components/seo/JsonLd';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';
import { Fade } from '@/components/animate-ui/primitives/effects/fade';

export const generateMetadata = pageMetadata('');

export default async function HomePage() {
  const t = await getTranslations();
  const locale = await getLocale();

  return (
    <>
      <PageJsonLd path="" />
      {/* Hero — слайд 01 деки: паттерн-ноты, огромный navy-заголовок, слоган */}
      <section className="deck-hero">
        <div className="deck-hero__notes" aria-hidden="true" />
        <div className="deck-hero__body">
          <p className="deck-hero__pill">{t('index_hero_sub')}</p>
          <h1 translate="no" className="deck-display">
            <span>KEY</span>
            <span>ENTERTAINMENT</span>
          </h1>
          <p className="deck-hero__tag">{t('deck_tagline')}</p>
          <Link href={`/${locale}/distribution`} className="deck-hero__cta">
            {t('more')}
          </Link>
        </div>
      </section>

      {/* Statement — the tagline gets its own full-bleed typographic moment */}
      <section style={{ padding: 'var(--space-14) 6% var(--space-10)', background: '#fff' }}>
        <p
          className="deck-display" style={{ fontSize: 'clamp(2.2rem, 7vw, 5.5rem)', lineHeight: 0.98, color: 'var(--oxford)', margin: 0, textTransform: 'none' }}
          dangerouslySetInnerHTML={{ __html: t('index_tagline') }}
        />
      </section>

      {/* Who we are — Figma slide 02: intro + Mission / Goal / History blocks */}
      <section style={{ padding: '0 6% var(--space-16)', background: '#fff' }}>
        <div className="deck-who">
          <div className="deck-who__intro">
            <p
              className="deck-lead"
              style={{ color: 'var(--ink)', margin: '0 0 20px' }}
              dangerouslySetInnerHTML={{ __html: t('index_who_left') }}
            />
            <p
              style={{ color: 'var(--gray)', lineHeight: 1.6, letterSpacing: '-0.01em', margin: 0 }}
              dangerouslySetInnerHTML={{ __html: t('index_who_right') }}
            />
          </div>
          <Reveal className="deck-navy deck-navy--mission">
            <h2 className="deck-navy__title">{t('who_mission_title')}</h2>
            <p className="deck-navy__text">{t('who_mission_text')}</p>
            <Fade inView asChild>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="deck-navy__icon" src="/deck/globe.svg" alt="" width={200} height={200} loading="lazy" />
            </Fade>
          </Reveal>
          <Reveal className="deck-navy deck-navy--goal" delay={80}>
            <h2 className="deck-navy__title">{t('who_goal_title')}</h2>
            <p className="deck-navy__text">{t('who_goal_text')}</p>
            <Fade inView asChild>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="deck-navy__icon" src="/deck/target.svg" alt="" width={208} height={208} loading="lazy" />
            </Fade>
          </Reveal>
          <Reveal className="deck-navy deck-navy--history" delay={160}>
            <h2 className="deck-navy__title">{t('who_history_title')}</h2>
            <div className="deck-history__cols">
              <p className="deck-navy__text" style={{ maxWidth: 'none', flex: '0 0 36%' }} dangerouslySetInnerHTML={{ __html: t('who_history_left') }} />
              <p className="deck-navy__text" style={{ maxWidth: '36ch' }}>{t('who_history_right')}</p>
            </div>
            <div className="deck-timeline" aria-hidden="true"><span className="deck-timeline__year">2015</span></div>
          </Reveal>
        </div>
      </section>

      {/* Departments — Figma slide 03: navy rows, lime e-mail, solid icon */}
      <section style={{ padding: 'var(--space-14) 6% var(--space-16)', background: '#fff' }}>
        <div style={{ marginBottom: '48px' }}>
          <p style={{ fontSize: '0.72rem', letterSpacing: '4px', color: 'var(--navy-deep)', fontWeight: 700, marginBottom: '12px' }}>
            {t('index_eco_label')}
          </p>
          <h2 className="deck-display" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: 0 }}>
            {t('index_eco_title')}
          </h2>
          <p style={{ color: 'var(--ink)', fontSize: '1rem', lineHeight: 1.6, maxWidth: '560px', marginTop: '16px' }}>
            {t('index_eco_sub')}
          </p>
        </div>
        <div className="deck-rows">
          {[
            { href: '/distribution', title: 'Key Distribution Services', mail: 'distribution@keyent.kz', icon: 'distribution', w: 72, h: 58 },
            { href: '/legal', title: 'Key Legal Department', mail: 'legal@keyent.kz', icon: 'legal', w: 60, h: 67 },
            { href: '/label', title: 'Key Music Label', mail: 'music-label@keyent.kz', icon: 'label', w: 67, h: 67 },
            { href: '/pr', title: 'Key PR & Marketing Department', mail: 'pr@keyent.kz', icon: 'pr', w: 80, h: 80 },
            { href: '/booking', title: 'Key Booking Agency', mail: 'booking@keyent.kz', icon: 'booking', w: 80, h: 80 },
          ].map(({ href, title, mail, icon, w, h }, i) => (
            <Reveal key={href} delay={i * 60}>
              <Link href={`/${locale}${href}`} className="deck-row">
                <span>
                  <h3 className="deck-row__title" translate="no">{title}</h3>
                  <p className="deck-row__mail">{mail}</p>
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="deck-row__icon" src={`/deck/dept-${icon}.svg`} alt="" width={w} height={h} loading="lazy" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: 'var(--space-16) 6%', background: '#fff' }}>
        <div style={{ marginBottom: '64px' }}>
          <h2
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900 }}
            dangerouslySetInnerHTML={{ __html: t('index_stats_title') }}
          />
          <p style={{ color: 'var(--gray)', marginTop: '16px', maxWidth: '560px' }}>{t('index_stats_sub')}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '40px' }}>
          {[
            { num: '10+', label: t('index_stat1_label') },
            { num: '30M+', label: t('index_stat2_label') },
            { num: '1000+', label: t('index_stat3_label') },
            { num: '150+', label: t('index_stat4_label') },
            { num: '20+', label: t('index_stat5_label') },
          ].map(({ num, label }) => (
            <div key={num}>
              <CountUp value={num} className="stat-num" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', fontWeight: 900, color: 'var(--oxford)', lineHeight: 1 }} />
              <p
                style={{ color: 'var(--gray)', fontSize: '0.85rem', marginTop: '8px', lineHeight: 1.5 }}
                dangerouslySetInnerHTML={{ __html: label }}
              />
            </div>
          ))}
        </div>
      </section>
      <SectionDivider from="#fff" to="var(--oxford)" flip />

      {/* Mission + Contact us — слайд 23 деки: ноты, огромный «CONTACT US», телефон и почта */}
      <section className="on-dark deck-contact">
        <div className="deck-contact__notes" aria-hidden="true" />
        <Reveal className="deck-contact__body">
          <p className="deck-contact__label">{t('index_mission_label')}</p>
          <p className="deck-contact__quote" dangerouslySetInnerHTML={{ __html: t('index_mission_quote') }} />
          <h2 className="deck-display deck-contact__title">{t('deck_contact_us')}</h2>
          <ul className="deck-contact__list">
            <li>
              <Icon name="TablerIconPhoneCall" size={34} />
              <a href="tel:+77783520000">+7 778 352 00 00</a>
            </li>
            <li>
              <Icon name="TablerIconMail" size={34} />
              <a href="mailto:info@keyent.kz">info@keyent.kz</a>
            </li>
          </ul>
          <Link href={`/${locale}/contacts`} className="deck-hero__cta deck-hero__cta--lime">
            {t('index_mission_cta')}
          </Link>
        </Reveal>
      </section>
    </>
  );
}
