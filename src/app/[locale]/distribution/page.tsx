import { getTranslations, getLocale } from 'next-intl/server';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import DistributionInquiryForm from '@/components/DistributionInquiryForm';
import ServiceCard from '@/components/ServiceCard';
import Icon from '@/components/icons/Icon';
import { pageMetadata } from '@/lib/seo/metadata';
import PageJsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/PageHero';
import BlockCases from '@/components/blocks/BlockCases';
import BlockTiles from '@/components/blocks/BlockTiles';
import BlockSplit from '@/components/blocks/BlockSplit';

export const generateMetadata = pageMetadata('distribution');

const ytChannels = [
  { name: 'Qanay', handle: '@qanay.913', url: 'https://www.youtube.com/@qanay.913' },
  { name: 'Beibit Kushkaliyev', handle: '@beibitkushkaliev', url: 'https://www.youtube.com/@beibitkushkaliev' },
  { name: 'Anara Batyrkhan', handle: '@AnaraBatyrkhan', url: 'https://www.youtube.com/@AnaraBatyrkhan' },
  { name: 'Aigerim Altynbek', handle: '@aigerim_altynbek', url: 'https://www.youtube.com/@aigerim_altynbek' },
  { name: 'The Kitchen Songs', handle: '@thekitchensongs', url: 'https://www.youtube.com/@thekitchensongs' },
  { name: 'KOBA', handle: '@kobylandy_bolat', url: 'https://youtube.com/@kobylandy_bolat' },
  { name: 'Jordan Arakelyan', handle: '@JordanArakelyan', url: 'https://www.youtube.com/@JordanArakelyan' },
  { name: 'R-ONE', handle: '@ronemusic1', url: 'https://www.youtube.com/@ronemusic1' },
  { name: 'Azamat Torekhan', handle: '@Torekhan_azamat', url: 'https://www.youtube.com/@Torekhan_azamat' },
  { name: 'MATIN', handle: '@MATINMUZ', url: 'https://www.youtube.com/@MATINMUZ' },
];

const ttProfiles = [
  { name: 'Kalifarniya', handle: '@kalifarniyaga', url: 'https://www.tiktok.com/@kalifarniyaga' },
  { name: 'Ренат Гайсин', handle: '@gaissin', url: 'https://www.tiktok.com/@gaissin' },
  { name: 'Qanay', handle: '@qanay.913', url: 'https://www.tiktok.com/@qanay.913' },
  { name: 'Diana Ismail', handle: '@diana_ismail__', url: 'https://www.tiktok.com/@diana_ismail__' },
  { name: 'ESKO', handle: '@q1eskoo', url: 'https://www.tiktok.com/@q1eskoo' },
  { name: 'DAKELOT', handle: '@dakelot1', url: 'https://www.tiktok.com/@dakelot1' },
];

export default async function DistributionPage() {
  const t = await getTranslations();
  const locale = await getLocale();

  const platformListStyle: React.CSSProperties = {
    listStyle: 'decimal',
    paddingLeft: '20px',
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    color: 'var(--gray)',
    fontSize: '0.92rem',
    lineHeight: 1.7,
  };

  const PlatformDetails = ({
    whatHtml,
    resultLabel,
    resultNode,
  }: {
    whatHtml: string;
    resultLabel: string;
    resultNode: React.ReactNode;
  }) => (
    <div className="deck-navy-panel">
      <p className="deck-navy-panel__title">{t('platform_what_title')}</p>
      <ol className="deck-steps" dangerouslySetInnerHTML={{ __html: whatHtml }} />
      <div className="deck-navy-panel__result">
        <p className="deck-navy-panel__title deck-navy-panel__title--sm">{resultLabel}</p>
        {resultNode}
      </div>
    </div>
  );

  const ArtistStrip = ({
    items,
    visitLabel,
    icon,
  }: {
    items: { name: string; handle: string; url: string }[];
    visitLabel: string;
    icon: string;
  }) => (
    <div style={{ marginTop: '48px' }}>
      <div
        style={{
          display: 'flex',
          gap: '16px',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          paddingBottom: '8px',
        }}
      >
        {items.map((a) => (
          <a
            key={a.handle}
            href={a.url}
            target="_blank"
            rel="noopener noreferrer"
            className="artist-card"
            style={{
              flex: '0 0 200px',
              scrollSnapAlign: 'start',
              background: 'var(--off-white)',
              borderRadius: 'var(--radius-card)',
              padding: '20px',
              textDecoration: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
          >
            <span style={{ fontWeight: 800, color: 'var(--navy-deep)', fontSize: '0.95rem' }}>{a.name}</span>
            <span style={{ color: 'var(--gray)', fontSize: '0.78rem' }}>{a.handle}</span>
            <span className="sr-only">{visitLabel.replace(/\s*→\s*$/, '')}</span>
            <span className="artist-card-icon" aria-hidden="true">
              <Icon name={icon} size={22} />
            </span>
          </a>
        ))}
        <Link
          href={`/${locale}/contacts`}
          style={{
            flex: '0 0 200px',
            scrollSnapAlign: 'start',
            background: 'var(--card-lavender)',
            borderRadius: 'var(--radius-card)',
            padding: '20px',
            textDecoration: 'none',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '6px',
          }}
        >
          <span style={{ fontWeight: 800, color: 'var(--oxford)', fontSize: '0.95rem' }}>{t('channel_and_others')}</span>
          <span style={{ color: 'var(--oxford)', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
            {t('channel_contact_us')}
          </span>
        </Link>
      </div>
      <p style={{ textAlign: 'left', fontSize: '0.72rem', letterSpacing: '2px', color: 'var(--ink)', marginTop: '16px', textTransform: 'uppercase' }}>
        {t('carousel_hint')}
      </p>
    </div>
  );

  return (
    <>
      <PageJsonLd path="distribution" />
      <PageHero num="01 / DISTRIBUTION" lines={["KEY DISTRIBUTION", "SERVICES"]} tagline="MUSIC • STRATEGY • GROWTH" ticker={t('ticker_dist')} />

      {/* Фото-полоса со слайда 03 (тонировано navy через mix-blend: color) */}
      <section style={{ padding: '0 6%', background: '#fff' }}>
        <div className="deck-tint deck-band">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/deck/img/dist-hero.webp" alt="" width={1800} height={568} fetchPriority="low" />
        </div>
      </section>

      {/* S1 — Full Cycle */}
      <section style={{ padding: 'var(--space-16) 6%', background: '#fff' }}>
        <SectionHeading eyebrow={t('dist_s1_label')} on="light">{t('dist_s1_title')}</SectionHeading>
        <p style={{ color: 'var(--gray)', maxWidth: '720px', lineHeight: 1.8, marginBottom: '60px', fontSize: '1.05rem' }}>
          {t('dist_s1_sub')}
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {[
            { n: '1', icon: 'TablerIconPlaylist' },
            { n: '2', icon: 'TablerIconPlayerTrackNext' },
            { n: '3', icon: 'TablerIconAddressBook' },
            { n: '4', icon: 'TablerIconFlame' },
          ].map(({ n, icon }) => (
            <ServiceCard key={n} icon={icon} label={t(`dist_card${n}_title`)}>
              {t(`dist_card${n}_desc`)}
            </ServiceCard>
          ))}
        </div>
      </section>

      <BlockTiles
        title={t('blk_dist_title')}
        tiles={[
          { title: t('blk_t1_title'), text: t('blk_t1_text'), tone: 'indigo', icon: <Icon name="TablerIconPlaylist" size={160} /> },
          { title: t('blk_t2_title'), text: t('blk_t2_text'), tone: 'blue', icon: <Icon name="TablerIconPlayerTrackNext" size={160} /> },
          { title: t('blk_t3_title'), text: t('blk_t3_text'), tone: 'lime', icon: <Icon name="TablerIconNews" size={160} /> },
        ]}
      />
      <BlockSplit
        tone="navy"
        photo="/deck/img/ph-turntable.webp"
        title={t('blk_why_title')}
        intro={t('blk_why_intro')}
        items={[t('blk_why_1'), t('blk_why_2'), t('blk_why_3')]}
        note={t('blk_why_note')}
      />

      {/* Who we work with */}
      <section style={{ padding: 'var(--space-16) 6%', background: 'var(--card-lavender)' }}>
        <SectionHeading eyebrow={t('dist_partner_label')} on="periwinkle">{t('dist_partner_title')}</SectionHeading>
        <p style={{ color: 'var(--oxford)', marginBottom: '48px', maxWidth: '600px', lineHeight: 1.7 }}>
          {t('dist_partner_sub')}
        </p>
        <div className="deck-wall" aria-hidden="true">
          {Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(2, '0')).map((n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={n} src={`/deck/img/cover-${n}.webp`} alt="" width={140} height={140} loading="lazy" />
          ))}
        </div>
        <div className="mobile-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', maxWidth: '600px' }}>
          <div style={{ borderLeft: '2px solid var(--oxford)', paddingLeft: '18px' }}>
            <h3 style={{ fontWeight: 800, marginBottom: '8px' }}>{t('dist_artists_title')}</h3>
            <p style={{ color: 'var(--oxford)', fontSize: '0.9rem', lineHeight: 1.6 }}>{t('dist_artists_desc')}</p>
          </div>
          <div style={{ borderLeft: '2px solid var(--oxford)', paddingLeft: '18px' }}>
            <h3 style={{ fontWeight: 800, marginBottom: '8px' }}>{t('dist_companies_title')}</h3>
            <p style={{ color: 'var(--oxford)', fontSize: '0.9rem', lineHeight: 1.6 }}>{t('dist_companies_desc')}</p>
          </div>
        </div>
      </section>

      {/* YouTube Management */}
      <section style={{ padding: 'var(--space-16) 6%', background: '#fff' }}>
        <SectionHeading eyebrow={t('dist_yt_label')} on="light">{t('dist_yt_title')}</SectionHeading>
        <p style={{ color: 'var(--gray)', maxWidth: '680px', lineHeight: 1.7, fontSize: '1.05rem' }}>
          {t('dist_yt_sub')}
        </p>

        <PlatformDetails
          whatHtml={t('dist_yt_list')}
          resultLabel={t('platform_result_label')}
          resultNode={<p style={{ color: 'var(--gray)', fontSize: '0.92rem', lineHeight: 1.7, margin: 0 }}>{t('dist_yt_result')}</p>}
        />

        <div className="deck-yt-cases">
          {[
            { img: 'qanay-b', name: 'Qanay', url: ytChannels[0].url, k: 'q' },
            { img: 'beibit', name: 'Beibit Kushkaliyev', url: ytChannels[1].url, k: 'b' },
            { img: 'qanay-a', name: 'Anara Batyrkhan', url: ytChannels[2].url, k: 'a' },
          ].map(({ img, name, url, k }) => (
            <a key={k} href={url} target="_blank" rel="noopener noreferrer" className="deck-card deck-yt-card">
              <div className="deck-yt-card__shot">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/deck/img/yt-${img}.webp`} alt={`${name} — YouTube`} loading="lazy" />
              </div>
              <h3 translate="no">{name}</h3>
              <ul>
                {[1, 2, 3].map((n) => (
                  <li key={n}>{t(`dist_ytc_${k}${n}`)}</li>
                ))}
              </ul>
            </a>
          ))}
        </div>

        <ArtistStrip items={ytChannels} visitLabel={t('yt_visit_channel')} icon="TablerIconBrandYoutube" />
      </section>

      {/* TikTok for Artists */}
      <section style={{ padding: 'var(--space-16) 6%', background: 'var(--card-lavender)' }}>
        <SectionHeading eyebrow={t('dist_tt_label')} on="periwinkle">{t('dist_tt_title')}</SectionHeading>
        <p style={{ color: 'var(--oxford)', maxWidth: '680px', lineHeight: 1.7, fontSize: '1.05rem' }}>
          {t('dist_tt_sub')}
        </p>

        <PlatformDetails
          whatHtml={t('dist_tt_list')}
          resultLabel={t('platform_result_label')}
          resultNode={<ol style={platformListStyle} dangerouslySetInnerHTML={{ __html: t('dist_tt_result') }} />}
        />

        <BlockCases
          title={t('dist_cases_title')}
          points={[t('tt_c1'), t('tt_c2'), t('tt_c3'), t('tt_c4'), t('tt_c5')]}
          shots={[
            { src: '/deck/img/tt-1.webp', alt: 'TikTok: gaissin' },
            { src: '/deck/img/tt-2.webp', alt: 'TikTok: kalifarniyaga' },
            { src: '/deck/img/tt-3.webp', alt: 'TikTok: qanay.913' },
            { src: '/deck/img/tt-4.webp', alt: 'TikTok: q1eskoo' },
            { src: '/deck/img/tt-5.webp', alt: 'TikTok: diana_ismail__' },
            { src: '/deck/img/tt-6.webp', alt: 'TikTok: dakelot1' },
          ]}
        />

        <ArtistStrip items={ttProfiles} visitLabel={t('tt_visit_profile')} icon="TablerIconBrandTiktok" />
      </section>

      {/* CTA Form */}
      <section className="on-dark" style={{ padding: 'var(--space-16) 6%', background: 'var(--oxford)', textAlign: 'left', position: 'relative', overflow: 'hidden' }}>
        <div
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/pattern-4-navy.svg)', backgroundSize: '420px', opacity: 0.3, mixBlendMode: 'overlay', pointerEvents: 'none' }}
        />
        <div className="mobile-stack" style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
          <div>
        <SectionHeading eyebrow={t('contacts_label')} on="dark">{t('contacts_form_title')}</SectionHeading>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '40px', maxWidth: '560px', margin: '0 0 40px' }}>
          {t('dist_form_intro')}
        </p>
          </div>
          <DistributionInquiryForm />
        </div>
      </section>
    </>
  );
}
