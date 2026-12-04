import { getTranslations } from 'next-intl/server';
import SectionHeading from '@/components/SectionHeading';
import LabelInquiryForm from '@/components/LabelInquiryForm';
import Icon from '@/components/icons/Icon';
import BlockSplit from '@/components/blocks/BlockSplit';
import BlockTiles from '@/components/blocks/BlockTiles';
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
      <PageHero object="label" num="03 / CREATIVE HEART" lines={["KEY MUSIC", "LABEL"]} tagline="SOUND • IDENTITY • VISION" ticker={t('ticker_label')} />

      <BlockSplit
        tone="pale"
        photo="/deck/img/ph-mission.webp"
        eyebrow={t('label_phil_label')}
        title={t('label_phil_title')}
        intro={t('label_phil_text')}
      />
      <BlockSplit
        tone="indigo"
        flip
        photo="/deck/img/ph-lights.webp"
        eyebrow="STAGE 01"
        title={t('label_s1_title')}
        intro={t('label_s1_desc')}
        items={[t('label_li1'), t('label_li2'), t('label_li3')]}
      />
      <BlockTiles
        eyebrow="STAGE 02"
        title={t('label_s2_title')}
        intro={t('label_s2_desc')}
        tiles={[
          { title: t('label_video_title'), text: t('label_video_desc'), tone: 'indigo', icon: <Icon name={VISUAL_ICONS.video} size={160} /> },
          { title: t('label_design_title'), text: t('label_design_desc'), tone: 'lime', icon: <Icon name={VISUAL_ICONS.design} size={160} /> },
        ]}
      />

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
