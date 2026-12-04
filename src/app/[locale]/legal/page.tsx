import { getTranslations } from 'next-intl/server';
import LegalShop from '@/components/LegalShop';
import LegalInquiryForm from '@/components/LegalInquiryForm';
import SectionHeading from '@/components/SectionHeading';
import DeckColumns from '@/components/DeckColumns';
import BlockSplit from '@/components/blocks/BlockSplit';
import { pageMetadata } from '@/lib/seo/metadata';
import PageJsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/PageHero';
import { CtaButton } from '@/components/ui/cta-button';

export const generateMetadata = pageMetadata('legal');

export default async function LegalPage() {
  const t = await getTranslations();
  const services = ['s1', 's2', 's3', 's4'];

  return (
    <>
      <PageJsonLd path="legal" />
      <PageHero object="legal" num="02 / PROTECTION" lines={["KEY LEGAL", "DEPARTMENT"]} tagline="SECURITY • COPYRIGHT • INTEGRITY • 2026" ticker={t('ticker_legal')} />

      {/* Дисклеймер — серая приписка под вводным (слайд 12) */}
      <section style={{ padding: '0 6% clamp(32px, 4vw, 56px)', background: '#fff' }}>
        <p className="deck-disclaimer">{t('legal_disclaimer')}</p>
      </section>

      {/* Areas of protection — колонки на navy (слайд 12) */}
      <DeckColumns
        eyebrow={t('legal_areas_label')}
        title={t('legal_areas_title')}
        cols={2}
        items={services.map((s) => ({ title: t(`legal_${s}_title`), text: t(`legal_${s}_desc`) }))}
      />

      {/* Brands & Finance */}
      <BlockSplit tone="pale" mark eyebrow={t('legal_finance_label')} title={t('legal_finance_title')}>
        <div>
          <h3 className="blk__subtitle">{t('legal_tm_title')}</h3>
          <p className="blk__sub-text">{t('legal_tm_desc')}</p>
          <h3 className="blk__subtitle">{t('legal_fin_title')}</h3>
          <p className="blk__sub-text">{t('legal_fin_desc')}</p>
        </div>
      </BlockSplit>

      {/* Document solutions / shop */}
      <section style={{ padding: 'var(--space-16) 6%', background: 'var(--card-lavender)' }}>
        <SectionHeading eyebrow={t('legal_docs_label')} on="periwinkle">{t('legal_docs_title')}</SectionHeading>
        <p style={{ color: 'var(--oxford)', maxWidth: '600px', marginBottom: '8px', lineHeight: 1.7 }}>{t('legal_docs_sub')}</p>
        <LegalShop />
      </section>

      {/* Custom request — лаймовая плашка */}
      <section className="deck-cta-strip">
        <div>
          <h2 className="deck-display">{t('legal_custom_title')}</h2>
          <p>{t('legal_custom_desc')}</p>
        </div>
        <CtaButton href="#contact-section" tone="navy">{t('legal_custom_cta')}</CtaButton>
      </section>

      {/* Inquiry */}
      <section id="contact-section" className="on-dark" style={{ padding: 'var(--space-16) 6%', background: 'var(--oxford)', position: 'relative', overflow: 'hidden' }}>
        <div
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/pattern-4-navy.svg)', backgroundSize: '420px', opacity: 0.3, mixBlendMode: 'overlay', pointerEvents: 'none' }}
        />
        <div className="mobile-stack" style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
          <div>
            <SectionHeading eyebrow={t('legal_form_label')} on="dark">{t('legal_form_title')}</SectionHeading>
          </div>
          <LegalInquiryForm />
        </div>
      </section>
    </>
  );
}
