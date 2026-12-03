import { getTranslations } from 'next-intl/server';
import SectionHeading from '@/components/SectionHeading';
import PrInquiryForm from '@/components/PrInquiryForm';
import ServiceCard from '@/components/ServiceCard';
import SectionDivider from '@/components/SectionDivider';
import { pageMetadata } from '@/lib/seo/metadata';
import PageJsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/PageHero';
import BlockSplit from '@/components/blocks/BlockSplit';

const SERVICE_ICONS: Record<string, string> = {
  s1: 'TablerIconNews',
  s2: 'TablerIconMailForward',
  s3: 'TablerIconFlame',
  s4: 'TablerIconUsers',
  s5: 'TablerIconPlayerTrackNext',
  s6: 'TablerIconUser',
};

export const generateMetadata = pageMetadata('pr');

const CASES = [
  { name: 'DODO PIZZA', logo: 'l01', key: 'pr_case1' as const },
  { name: 'COCA-COLA', logo: 'l05', key: 'pr_case2' as const },
  { name: 'BURGER KING', logo: 'l06', key: 'pr_case3' as const },
  { name: 'XIAOMI', logo: 'l07', key: 'pr_case4' as const },
  { name: 'STAR OF ASIA', logo: 'l10', key: 'pr_case5' as const },
  { name: 'PARTY AYUL', logo: 'l09', key: 'pr_case6' as const },
  { name: 'ZERDELI SCHOOL', logo: 'l08', key: 'pr_case7' as const },
  { name: 'KALIFARNIYA', logo: 'l02', key: null },
  { name: 'QANAY', logo: 'l03', key: null },
  { name: "ALMA'LE", logo: 'l04', key: null },
  { name: 'ALMATY FILM FESTIVAL', logo: 'l11', key: 'pr_case8' as const },
];

export default async function PrPage() {
  const t = await getTranslations();
  return (
    <>
      <PageJsonLd path="pr" />
      <PageHero num="04 / STRATEGY" lines={["KEY PR &","MARKETING"]} tagline="IMAGE • REPUTATION • GROWTH" />

      {/* Mission */}
      <section style={{ padding: 'var(--space-16) 6%', background: '#fff' }}>
        <SectionHeading eyebrow={t('pr_mission_label')} on="light">{t('pr_mission_title')}</SectionHeading>
        <p style={{ color: 'var(--gray)', fontSize: 'clamp(1rem, 1.6vw, 1.15rem)', lineHeight: 1.8, maxWidth: '760px' }}>{t('pr_mission_text')}</p>
      </section>

      <BlockSplit
        tone="indigo"
        flip
        photo="/deck/img/ph-megaphones.webp"
        title={t('blk_rel_title')}
        intro={t('blk_rel_intro')}
        items={[t('blk_rel_1'), t('blk_rel_2'), t('blk_rel_3')]}
        note={t('blk_rel_note')}
      />
      <SectionDivider from="#fff" to="var(--card-lavender)" flip />

      {/* Services */}
      <section className="on-dark deck-navy-section" style={{ padding: 'var(--space-16) 6%' }}>
        <SectionHeading eyebrow={t('pr_services_label')} on="dark">{t('pr_services_title')}</SectionHeading>
        <div className="deck-grid-3">
          {['s1','s2','s3','s4','s5','s6'].map((s) => (
            <ServiceCard key={s} icon={SERVICE_ICONS[s]} label={t(`pr_${s}_title`)} on="navy">
              {t(`pr_${s}_desc`)}
            </ServiceCard>
          ))}
        </div>
      </section>
      <SectionDivider from="var(--card-lavender)" to="#fff" />

      {/* Cases / brands */}
      <section style={{ padding: 'var(--space-16) 6%', background: '#fff' }}>
        <div style={{ marginBottom: '60px', textAlign: 'left' }}>
          <SectionHeading eyebrow={t('pr_cases_label')} on="light">{t('pr_cases_title')}</SectionHeading>
          <p style={{ color: 'var(--gray)', maxWidth: '680px', margin: 0, fontSize: '0.95rem', lineHeight: 1.6 }}>{t('pr_cases_sub')}</p>
        </div>
        <div className="deck-logo-grid">
          {CASES.map((c) => (
            <div key={c.name} className="deck-card deck-logo-card">
              <div className="deck-logo-tile">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/deck/img/logo-${c.logo}.webp`} alt={c.name} loading="lazy" style={c.logo === 'l01' ? { mixBlendMode: 'darken' } : undefined} />
              </div>
              <h3 translate="no">{c.name}</h3>
              <p>{c.key ? t(c.key) : 'Branding.'}</p>
            </div>
          ))}
          <div className="deck-card deck-logo-card deck-logo-more">
            <p>{t('pr_and_more')}</p>
          </div>
        </div>
      </section>
      <SectionDivider from="#fff" to="var(--oxford)" flip />

      {/* CTA — inquiry form */}
      <section className="on-dark" style={{ padding: 'var(--space-16) 6%', background: 'var(--oxford)', textAlign: 'left', position: 'relative', overflow: 'hidden' }}>
        <div
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/pattern-4-navy.svg)', backgroundSize: '420px', opacity: 0.3, mixBlendMode: 'overlay', pointerEvents: 'none' }}
        />
        <div className="mobile-stack" style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
          <div>
        <SectionHeading eyebrow={t('pr_form_label')} on="dark">{t('pr_form_title')}</SectionHeading>
          </div>
          <PrInquiryForm />
        </div>
      </section>
    </>
  );
}
