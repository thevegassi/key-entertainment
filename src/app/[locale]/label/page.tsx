import { getTranslations } from 'next-intl/server';
import SectionHeading from '@/components/SectionHeading';
import LabelInquiryForm from '@/components/LabelInquiryForm';
import ServiceCard from '@/components/ServiceCard';
import SectionDivider from '@/components/SectionDivider';
import { pageMetadata } from '@/lib/seo/metadata';
import PageJsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/PageHero';

const VISUAL_ICONS: Record<string, string> = { video: 'TablerIconPlayerTrackNext', design: 'TablerIconVinyl' };

export const generateMetadata = pageMetadata('label');

export default async function LabelPage() {
  const t = await getTranslations();

  return (
    <>
      <PageJsonLd path="label" />
      <PageHero num="03 / CREATIVE HEART" lines={["KEY MUSIC", "LABEL"]} tagline="SOUND • IDENTITY • VISION" />

      {/* Philosophy */}
      <section style={{ padding: 'var(--space-16) 6%', background: '#fff' }}>
        <SectionHeading eyebrow={t('label_phil_label')} on="light">{t('label_phil_title')}</SectionHeading>
        <p style={{ color: 'var(--gray)', maxWidth: '720px', lineHeight: 1.8, fontSize: '1.05rem' }}>
          {t('label_phil_text')}
        </p>
      </section>
      <SectionDivider from="#fff" to="var(--card-lavender)" flip />

      {/* Stage 01 — Music Production */}
      <section style={{ padding: 'var(--space-16) 6%', background: 'var(--card-lavender)', position: 'relative', overflow: 'hidden' }}>
        <span aria-hidden="true" className="deck-bignum" data-n="01" style={{ position: 'absolute', top: '-0.15em', right: '4%', fontSize: 'clamp(8rem, 22vw, 16rem)', fontWeight: 900, color: 'rgba(255,255,255,0.5)', lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'start', position: 'relative' }}>
          <div>
            <p style={{ fontSize: '0.72rem', letterSpacing: '4px', color: 'var(--oxford)', fontWeight: 800, marginBottom: '12px', textTransform: 'uppercase' }}>STAGE 01</p>
            <h3 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.8rem)', fontWeight: 900, marginBottom: '16px' }}>{t('label_s1_title')}</h3>
            <p style={{ color: 'var(--oxford)', fontSize: '1rem', lineHeight: 1.7 }}>{t('label_s1_desc')}</p>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {['label_li1', 'label_li2', 'label_li3'].map((key) => (
              <li
                key={key}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '14px',
                  background: '#fff',
                  borderRadius: 'var(--radius-card)',
                  padding: '18px 20px',
                  fontSize: '0.95rem',
                  color: 'var(--ink)',
                }}
              >
                <span style={{ color: 'var(--accent-ink)', background: 'var(--accent)', borderRadius: '50%', width: '22px', height: '22px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 900 }}>
                  ✓
                </span>
                <span>{t(key)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <SectionDivider from="var(--card-lavender)" to="#fff" />

      {/* Stage 02 — Visual Production */}
      <section style={{ padding: 'var(--space-16) 6%', background: '#fff', position: 'relative', overflow: 'hidden' }}>
        <span aria-hidden="true" className="deck-bignum" data-n="02" style={{ position: 'absolute', top: '-0.15em', right: '4%', fontSize: 'clamp(8rem, 22vw, 16rem)', fontWeight: 900, color: 'var(--off-white)', lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }} />
        <p style={{ fontSize: '0.72rem', letterSpacing: '4px', color: 'var(--navy-deep)', fontWeight: 800, marginBottom: '12px', textTransform: 'uppercase', position: 'relative' }}>STAGE 02</p>
        <h3 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.8rem)', fontWeight: 900, marginBottom: '16px', position: 'relative' }}>{t('label_s2_title')}</h3>
        <p style={{ color: 'var(--gray)', maxWidth: '680px', lineHeight: 1.7, marginBottom: '48px', fontSize: '1rem', position: 'relative' }}>{t('label_s2_desc')}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', position: 'relative' }}>
          {['video', 'design'].map((s) => (
            <ServiceCard key={s} icon={VISUAL_ICONS[s]} label={t(`label_${s}_title`)}>
              {t(`label_${s}_desc`)}
            </ServiceCard>
          ))}
        </div>
      </section>
      <SectionDivider from="#fff" to="var(--oxford)" flip />

      {/* CTA — Send Demo */}
      <section className="on-dark" style={{ padding: 'var(--space-16) 6%', background: 'var(--oxford)', textAlign: 'left', position: 'relative', overflow: 'hidden' }}>
        <div
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/pattern-4-navy.svg)', backgroundSize: '420px', opacity: 0.3, mixBlendMode: 'overlay', pointerEvents: 'none' }}
        />
        <div className="mobile-stack" style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
          <div>
        <SectionHeading eyebrow={t('label_form_label')} on="dark">{t('label_form_title')}</SectionHeading>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '40px', maxWidth: '560px', margin: '0 0 40px' }}>
          {t('label_form_sub')}
        </p>
          </div>
          <LabelInquiryForm />
        </div>
      </section>
    </>
  );
}
