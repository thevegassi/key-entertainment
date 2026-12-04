import { getTranslations } from 'next-intl/server';
import SectionHeading from '@/components/SectionHeading';
import PrInquiryForm from '@/components/PrInquiryForm';
import ServiceCard from '@/components/ServiceCard';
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

// Порядок и подписи — как на слайде 15 деки (ряды слева направо).
const CASES = [
  { name: 'Dodo Pizza', logo: 'l01', desc: 'prc_dodo' as const },
  { name: 'Kalifarniya', logo: 'l02', desc: 'prc_branding' as const },
  { name: 'Qanay', logo: 'l03', desc: 'prc_branding' as const },
  { name: "Alma'le", logo: 'l04', desc: 'prc_branding' as const },
  { name: 'Coca-Cola', logo: 'l05', desc: 'prc_tiktok' as const },
  { name: 'Burger King', logo: 'l06', desc: 'prc_tiktok' as const },
  { name: 'Xiaomi', logo: 'l07', desc: 'prc_tiktok' as const },
  { name: 'Zerdeli International School', logo: 'l08', desc: 'prc_zerdeli' as const },
  { name: 'Political Party “Auyl”', logo: 'l09', desc: 'prc_auyl' as const, nameKey: 'prc_party' as const },
  { name: 'Star of Asia', logo: 'l10', desc: 'prc_support' as const, nameKey: 'prc_fest' as const, sub: 'Star of Asia 2017/2018/2019' },
  { name: 'Almaty Film Festival 2018\\2019', logo: 'l11', desc: 'prc_support' as const },
];

export default async function PrPage() {
  const t = await getTranslations();
  return (
    <>
      <PageJsonLd path="pr" />
      <PageHero num="04 / STRATEGY" lines={["KEY PR &","MARKETING"]} tagline="IMAGE • REPUTATION • GROWTH" ticker={t('ticker_pr')} />

      {/* Mission */}
      <BlockSplit
        tone="navy"
        photo="/deck/img/ph-mission.webp"
        eyebrow={t('pr_mission_label')}
        title={t('pr_mission_title')}
        intro={t('pr_mission_text')}
      />

      <BlockSplit
        tone="indigo"
        flip
        photo="/deck/img/ph-megaphones.webp"
        title={t('blk_rel_title')}
        intro={t('blk_rel_intro')}
        items={[t('blk_rel_1'), t('blk_rel_2'), t('blk_rel_3')]}
        note={t('blk_rel_note')}
      />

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

      {/* Cases / brands — слайд 15 деки: тёмная панель, 4×3 карточки «логотип + текст» */}
      <section className="on-dark pr-cases">
        <div className="pr-cases__head">
          <h2 className="pr-cases__title">{t('pr_cases_title')}</h2>
          <p className="pr-cases__sub">{t('pr_cases_sub')}</p>
        </div>
        <ul className="pr-cases__grid">
          {CASES.map((c) => (
            <li key={c.name} className="pr-case">
              <div className="pr-case__logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/deck/img/logo-${c.logo}.webp`} alt={c.name} loading="lazy" style={c.logo === 'l01' ? { mixBlendMode: 'darken' } : undefined} />
              </div>
              <div className="pr-case__text">
                <h3 translate={c.sub ? undefined : 'no'}>{c.sub ? t('prc_fest') : c.nameKey ? t(c.nameKey) : c.name}</h3>
                {c.sub && <p className="pr-case__sub" translate="no">{c.sub}</p>}
                <p>{t(c.desc)}</p>
              </div>
            </li>
          ))}
          <li className="pr-case pr-case--more">
            <div className="pr-case__logo" aria-hidden="true" />
            <div className="pr-case__text"><h3>{t('pr_and_more')}</h3></div>
          </li>
        </ul>
      </section>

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
