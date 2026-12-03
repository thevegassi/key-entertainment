import { getLocale, getTranslations } from 'next-intl/server';
import PageHero from '@/components/PageHero';

export const metadata = { title: '404 | Key Entertainment', robots: { index: false, follow: false } };

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations();
  return (
    <PageHero
      num="404"
      lines={['404']}
      tagline={t('nf_text')}
      cta={{ href: `/${locale}`, label: t('nf_cta') }}
    />
  );
}
