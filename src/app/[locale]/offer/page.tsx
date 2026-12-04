import { getTranslations } from 'next-intl/server';
import PageHero from '@/components/PageHero';
import LegalLayout from '@/components/LegalLayout';
import { pageMetadata } from '@/lib/seo/metadata';
import PageJsonLd from '@/components/seo/JsonLd';

export const generateMetadata = pageMetadata('offer');

export default async function OfferPage() {
  const t = await getTranslations();
  return (
    <>
      <PageJsonLd path="offer" />
      <PageHero compact num="LEGAL DOCUMENT" titleHtml={t('offer_title')} />

      <LegalLayout
        meta={t('offer_meta')}
        toc={[{ id: 'h1', label: t('offer_h1') }, { id: 'h2', label: t('offer_h2') }, { id: 'h3', label: t('offer_h3') }, { id: 'h4', label: t('offer_h4') }, { id: 'h5', label: t('offer_h5') }, { id: 'h6', label: t('offer_h6') }, { id: 'h7', label: t('offer_h7') }, { id: 'h8', label: t('offer_h8') }, { id: 'h9', label: t('offer_h9') }, { id: 'h10', label: t('offer_h10') }, { id: 'h11', label: t('offer_h11') }, { id: 'h12', label: t('offer_h12') }, { id: 'h13', label: t('offer_h13') }]}
      >
        <div className="highlight">
          <p>{t('offer_highlight')}</p>
        </div>

        <h2 id="h1">{t('offer_h1')}</h2>
        <p dangerouslySetInnerHTML={{ __html: t('offer_p_executor') }} />
        <p dangerouslySetInnerHTML={{ __html: t('offer_p_client') }} />
        <p dangerouslySetInnerHTML={{ __html: t('offer_p_services') }} />
        <p dangerouslySetInnerHTML={{ __html: t('offer_p_accept') }} />
        <p dangerouslySetInnerHTML={{ __html: t('offer_p_site') }} />

        <h2 id="h2">{t('offer_h2')}</h2>
        <p>{t('offer_p_scope_intro')}</p>
        <ul dangerouslySetInnerHTML={{ __html: t('offer_list_services') }} />
        <p>{t('offer_p_scope')}</p>

        <h2 id="h3">{t('offer_h3')}</h2>
        <ol dangerouslySetInnerHTML={{ __html: t('offer_procedure_list') }} />

        <h2 id="h4">{t('offer_h4')}</h2>
        <p>{t('offer_p_price')}</p>
        <ul dangerouslySetInnerHTML={{ __html: t('offer_list_payment') }} />
        <p dangerouslySetInnerHTML={{ __html: t('offer_p_prepay') }} />

        <h2 id="h5">{t('offer_h5')}</h2>
        <div dangerouslySetInnerHTML={{ __html: t('offer_executor_duties') }} />

        <h2 id="h6">{t('offer_h6')}</h2>
        <div dangerouslySetInnerHTML={{ __html: t('offer_client_duties') }} />

        <h2 id="h7">{t('offer_h7')}</h2>
        <p>{t('offer_p_liability')}</p>
        <div dangerouslySetInnerHTML={{ __html: t('offer_liability_extra') }} />

        <h2 id="h8">{t('offer_h8')}</h2>
        <p>{t('offer_p_force')}</p>

        <h2 id="h9">{t('offer_h9')}</h2>
        <p>{t('offer_p_conf')}</p>

        <h2 id="h10">{t('offer_h10')}</h2>
        <p>{t('offer_p_ip')}</p>

        <h2 id="h11">{t('offer_h11')}</h2>
        <p dangerouslySetInnerHTML={{ __html: t('offer_p_disputes') }} />
        <p dangerouslySetInnerHTML={{ __html: t('offer_applicable_law') }} />

        <h2 id="h12">{t('offer_h12')}</h2>
        <p>{t('offer_p_validity')}</p>

        <h2 id="h13">{t('offer_h13')}</h2>
        <table>
          <tbody dangerouslySetInnerHTML={{ __html: t('offer_requisites') }} />
        </table>
      </LegalLayout>
    </>
  );
}
