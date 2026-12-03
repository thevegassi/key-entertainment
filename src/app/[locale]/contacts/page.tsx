import { getTranslations } from 'next-intl/server';
import ContactForm from '@/components/ContactForm';
import SectionDivider from '@/components/SectionDivider';
import SocialLinks from '@/components/SocialLinks';
import { pageMetadata } from '@/lib/seo/metadata';
import PageJsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/PageHero';

export const generateMetadata = pageMetadata('contacts');

const DEPARTMENTS = [
  { label: null, labelKey: 'contacts_general_title' as const, subKey: 'contacts_general_sub' as const, email: 'info@keyent.kz' },
  { label: 'Label', subKey: 'contacts_label_sub' as const, email: 'music-label@keyent.kz' },
  { label: 'Distribution', subKey: 'contacts_dist_sub' as const, email: 'distribution@keyent.kz' },
  { label: 'Booking', subKey: 'contacts_book_sub' as const, email: 'booking@keyent.kz' },
  { label: 'Legal', subKey: 'contacts_legal_sub' as const, email: 'legal@keyent.kz' },
  { label: 'PR & Marketing', subKey: 'contacts_pr_sub' as const, email: 'pr@keyent.kz' },
];

export default async function ContactsPage() {
  const t = await getTranslations();
  return (
    <>
      <PageJsonLd path="contacts" />
      <PageHero num={t('contacts_label')} titleHtml={t('contacts_title')} />

      {/* Departments + socials + form */}
      <section style={{ padding: 'var(--space-16) 6%', background: '#fff' }}>
        <div className="mobile-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 'var(--space-14)', alignItems: 'start' }}>
          <div>
            <div className="mobile-stack" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-8) var(--space-6)' }}>
              {DEPARTMENTS.map((d) => (
                <div key={d.email}>
                  <p style={{ color: 'var(--navy-deep)', letterSpacing: '2px', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 900 }}>
                    {d.labelKey ? t(d.labelKey) : d.label}
                  </p>
                  <p style={{ color: 'var(--gray)', fontSize: '0.72rem', fontWeight: 700, marginBottom: '6px', lineHeight: 1.5, letterSpacing: '0.3px' }}>
                    {t(d.subKey)}
                  </p>
                  <a href={`mailto:${d.email}`} style={{ color: 'var(--ink)', textDecoration: 'none', fontWeight: 300, fontSize: '0.92rem' }}>
                    {d.email}
                  </a>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 'var(--space-10)', paddingTop: 'var(--space-8)', borderTop: '1px solid var(--hairline)' }}>
              <p style={{ color: 'var(--navy-deep)', letterSpacing: '3px', fontSize: '0.72rem', textTransform: 'uppercase', marginBottom: 'var(--space-6)', fontWeight: 800 }}>
                {t('contacts_socials')}
              </p>
              <SocialLinks tone="light" size={44} />
            </div>
          </div>

          <div style={{ background: 'var(--off-white)', borderRadius: 'var(--radius-card)', padding: 'clamp(28px, 4vw, 40px)' }}>
            <h2 style={{ marginBottom: 'var(--space-6)', fontWeight: 900, letterSpacing: '1px', color: 'var(--navy-deep)', fontSize: '0.85rem', textTransform: 'uppercase' }}>
              {t('contacts_form_title')}
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
