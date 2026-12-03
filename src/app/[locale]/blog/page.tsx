import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { ARTICLES } from '@/content/articles';
import { buildMetadata } from '@/lib/seo/metadata';
import { breadcrumbSchema } from '@/lib/seo/schema';
import { SITE_NAME, isLocale, pageUrl, type Locale } from '@/lib/seo/site';
import SectionDivider from '@/components/SectionDivider';
import { JsonLdScript } from '@/components/seo/JsonLd';
import PageHero from '@/components/PageHero';

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildMetadata({
    locale,
    path: 'blog',
    title: `Blog | ${SITE_NAME}`,
    description: 'Articles about music distribution, labels, booking, PR and legal protection for artists in Kazakhstan.',
  });
}

export default async function BlogIndex({ params }: P) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const t = await getTranslations();

  const items = ARTICLES
    .filter((a) => a.content[locale])
    .map((a) => ({ ...a, c: a.content[locale]! }))
    .sort((a, b) => new Date(b.published).getTime() - new Date(a.published).getTime());

  if (!items.length) notFound(); // пока статей нет — раздел не публикуется

  const dateFmt = (iso: string) =>
    new Date(iso).toLocaleDateString(locale === 'en' ? 'en-GB' : locale === 'kz' ? 'kk-KZ' : 'ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  return (
    <>
      <JsonLdScript
        data={breadcrumbSchema([
          { name: SITE_NAME, url: pageUrl(locale, '') },
          { name: 'Blog', url: pageUrl(locale, 'blog') },
        ])}
      />
      <PageHero num={t('blog_hero_label')} lines={[t('blog_hero_title')]} tagline={t('blog_hero_sub')} />

      <section style={{ padding: '80px 6% 120px', background: '#fff' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
          {items.map((a) => (
            <Link key={a.slug} href={`/${locale}/blog/${a.slug}`} className="post-card">
              <span className="post-tag">{a.department.toUpperCase()}</span>
              <h2 className="post-title">{a.c.title}</h2>
              <p className="post-excerpt">{a.c.description}</p>
              <div className="post-meta">
                <span>{dateFmt(a.published)}</span>
                <span className="post-more">{t('blog_read_more')}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
