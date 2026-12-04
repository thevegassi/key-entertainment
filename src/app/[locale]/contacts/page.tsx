import { getTranslations } from 'next-intl/server';
import ContactForm from '@/components/ContactForm';
import SocialLinks from '@/components/SocialLinks';
import { pageMetadata } from '@/lib/seo/metadata';
import PageJsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

export const generateMetadata = pageMetadata('contacts');

const DEPARTMENTS = [
  { labelKey: 'contacts_general_title' as const, subKey: 'contacts_general_sub' as const, email: 'info@keyent.kz', icon: null },
  { label: 'Key Distribution Services', subKey: 'contacts_dist_sub' as const, email: 'distribution@keyent.kz', icon: 'distribution' },
  { label: 'Key Music Label', subKey: 'contacts_label_sub' as const, email: 'music-label@keyent.kz', icon: 'label' },
  { label: 'Key Booking Agency', subKey: 'contacts_book_sub' as const, email: 'booking@keyent.kz', icon: 'booking' },
  { label: 'Key Legal Department', subKey: 'contacts_legal_sub' as const, email: 'legal@keyent.kz', icon: 'legal' },
  { label: 'Key PR & Marketing', subKey: 'contacts_pr_sub' as const, email: 'pr@keyent.kz', icon: 'pr' },
];

export default async function ContactsPage() {
  const t = await getTranslations();
  return (
    <>
      <PageJsonLd path="contacts" />
      <PageHero num={t('contacts_label')} titleHtml={t('contacts_title')} />

      {/* Отделы — строки-«таблетки» как на главной */}
      <section style={{ padding: 'var(--space-16) 6% var(--space-12)', background: '#fff' }}>
        <div className="deck-rows deck-rows--grid">
          {DEPARTMENTS.map((d, i) => (
            <Reveal key={d.email} delay={i * 50}>
              <a href={`mailto:${d.email}`} className="deck-row">
                <span>
                  <h3 className="deck-row__title" translate="no">{'labelKey' in d && d.labelKey ? t(d.labelKey) : d.label}</h3>
                  <p className="deck-row__sub">{t(d.subKey)}</p>
                  <p className="deck-row__mail">{d.email}</p>
                </span>
                {d.icon && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="deck-row__icon" src={`/deck/dept-${d.icon}.svg`} alt="" width={72} height={72} loading="lazy" />
                )}
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Форма на navy — как на остальных страницах; дальше плавно переходит в футер */}
      <section className="on-dark" style={{ padding: 'var(--space-16) 6%', background: 'var(--oxford)', position: 'relative', overflow: 'hidden' }}>
        <div
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/pattern-4-navy.svg)', backgroundSize: '420px', opacity: 0.3, mixBlendMode: 'overlay', pointerEvents: 'none' }}
        />
        <div className="mobile-stack" style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
          <div>
            <SectionHeading eyebrow={t('contacts_label')} on="dark">{t('contacts_form_title')}</SectionHeading>
            <p style={{ margin: '0 0 20px', color: 'rgba(255,255,255,.72)', fontSize: '1rem' }}>{t('contacts_socials')}</p>
            <SocialLinks tone="dark" size={48} />
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
