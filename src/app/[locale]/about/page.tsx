import { getTranslations, getLocale } from 'next-intl/server';
import Link from 'next/link';
import Marquee from '@/components/Marquee';
import BlockSplit from '@/components/blocks/BlockSplit';
import BlockTiles from '@/components/blocks/BlockTiles';
import { pageMetadata } from '@/lib/seo/metadata';
import PageJsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/PageHero';
import { CtaButton } from '@/components/ui/cta-button';
import { COOPERATED } from '@/content/cooperated';

export const generateMetadata = pageMetadata('about');

export default async function AboutPage() {
  const t = await getTranslations();
  const locale = await getLocale();

  return (
    <>
      <PageJsonLd path="about" />
      <PageHero num="KEY ENTERTAINMENT" titleHtml={t('about_hero_title')} />

      {/* Who we are */}
      <BlockSplit tone="navy" photo="/deck/img/ph-mission.webp" title={t('nav_about')} intro={t('about_who_left')}>
        <p className="blk__sub-text blk__sub-text--light">{t('about_who_right')}</p>
      </BlockSplit>

      {/* Goal / capitalization */}
      <BlockSplit
        tone="pale"
        flip
        mark
        eyebrow={t('index_goal_label')}
        title={<span dangerouslySetInnerHTML={{ __html: t('index_goal_title') }} />}
        intro={t('about_goal_p1')}
      >
        <p className="blk__sub-text">{t('about_goal_p2')}</p>
        <p className="deck-disclaimer">{t('about_quote')}</p>
      </BlockSplit>

      {/* Genesis */}
      <BlockTiles
        eyebrow={t('about_genesis_label')}
        title={t('about_genesis_title')}
        intro={<span dangerouslySetInnerHTML={{ __html: t('about_genesis_p1') }} />}
        tiles={[
          { title: '2015', text: t('about_founded'), tone: 'indigo' },
          { title: '06', text: t('about_cities'), tone: 'blue' },
          { title: '10+', text: t('about_years'), tone: 'lime' },
        ]}
      />

      {/* Mission */}
      <BlockSplit
        tone="indigo"
        flip
        photo="/deck/img/ph-lights.webp"
        eyebrow={t('index_mission_label')}
        title={t('about_mission_title')}
        intro={<span dangerouslySetInnerHTML={{ __html: t('about_mission_quote') }} />}
        note={t('about_mission_sub')}
      />

      {/* We have cooperated with — слайд 21 деки */}
      <section className="on-dark deck-navy-section deck-coop" style={{ padding: 'var(--space-16) 6%' }}>
        <h2 className="deck-display deck-coop__title">{t('deck_coop_title')}</h2>
        <div className="deck-coop__rows">
          {([
            ['deck_coop_artists', COOPERATED.artists],
            ['deck_coop_brands', COOPERATED.brands],
            ['deck_coop_gov', COOPERATED.government],
            ['deck_coop_partners', COOPERATED.partners],
          ] as const).map(([key, names], r) => (
            <div key={key} className="deck-coop__lane">
              <h3>{t(key)}</h3>
              <Marquee
                className="chip-rows"
                rows={1}
                repeat={4}
                duration={110 + r * 25}
                items={names.map((n) => <span key={n} className="coop-chip" translate="no">{n}</span>)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="deck-cta-strip">
        <div>
          <h2 className="deck-display">{t('about_cta_title')}</h2>
          <p>{t('about_cta_sub')}</p>
        </div>
        <CtaButton href={`/${locale}/contacts`} tone="navy">{t('nav_contacts')}</CtaButton>
      </section>
    </>
  );
}
