import { getTranslations } from 'next-intl/server';
import PageHero from '@/components/PageHero';
import LegalLayout from '@/components/LegalLayout';
import { pageMetadata } from '@/lib/seo/metadata';
import PageJsonLd from '@/components/seo/JsonLd';

export const generateMetadata = pageMetadata('privacy');

export default async function PrivacyPage() {
  const t = await getTranslations();
  return (
    <>
      <PageJsonLd path="privacy" />
      <PageHero compact num="LEGAL DOCUMENT" titleHtml={t('privacy_title')} />

      <LegalLayout
        meta={t('privacy_meta')}
        toc={[{ id: 'h1', label: t('privacy_h1') }, { id: 'h2', label: t('privacy_h2') }, { id: 'h3', label: t('privacy_h3') }, { id: 'h4', label: t('privacy_h4') }, { id: 'h5', label: t('privacy_h5') }, { id: 'h6', label: t('privacy_h6') }, { id: 'h7', label: t('privacy_h7') }, { id: 'h8', label: t('privacy_h8') }, { id: 'h9', label: t('privacy_h9') }, { id: 'h10', label: t('privacy_h10') }, { id: 'h11', label: t('privacy_h11') }]}
      >
        <h2 id="h1">{t('privacy_h1')}</h2>
        <p dangerouslySetInnerHTML={{ __html: t('privacy_p1') }} />
        <p dangerouslySetInnerHTML={{ __html: t('privacy_p2') }} />
        <p>{t('privacy_p3')}</p>

        <div className="highlight">
          <p>{t('privacy_highlight')}</p>
        </div>

        <h2 id="h2">{t('privacy_h2')}</h2>
        <p>{t('privacy_p_collect')}</p>
        <ul dangerouslySetInnerHTML={{ __html: t('privacy_list2') }} />

        <h2 id="h3">{t('privacy_h3')}</h2>
        <p>{t('privacy_p4')}</p>
        <ul dangerouslySetInnerHTML={{ __html: t('privacy_list3') }} />

        <h2 id="h4">{t('privacy_h4')}</h2>
        <p>{t('privacy_p_basis')}</p>
        <ul dangerouslySetInnerHTML={{ __html: t('privacy_list4') }} />

        <h2 id="h5">{t('privacy_h5')}</h2>
        <p>{t('privacy_p5')}</p>

        <h2 id="h6">{t('privacy_h6')}</h2>
        <p>{t('privacy_p6')}</p>
        <ul dangerouslySetInnerHTML={{ __html: t('privacy_list6') }} />

        <h2 id="h7">{t('privacy_h7')}</h2>
        <p>{t('privacy_p7')}</p>
        <ul dangerouslySetInnerHTML={{ __html: t('privacy_list7') }} />

        <h2 id="h8">{t('privacy_h8')}</h2>
        <p>{t('privacy_p8')}</p>
        <ul dangerouslySetInnerHTML={{ __html: t('privacy_list8') }} />
        <p dangerouslySetInnerHTML={{ __html: t('privacy_p9') }} />

        <h2 id="h9">{t('privacy_h9')}</h2>
        <p>{t('privacy_p10')}</p>

        <h2 id="h10">{t('privacy_h10')}</h2>
        <p>{t('privacy_p11')}</p>

        <h2 id="h11">{t('privacy_h11')}</h2>
        <p dangerouslySetInnerHTML={{ __html: t('privacy_contacts_block') }} />
        <p>
          Email: <a href="mailto:info@keyent.kz">info@keyent.kz</a><br />
          Telegram: <a href="https://t.me/keyentkz" target="_blank" rel="noopener noreferrer">@keyentkz</a>
        </p>
      </LegalLayout>
    </>
  );
}
