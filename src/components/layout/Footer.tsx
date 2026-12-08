import Link from 'next/link';
import { getTranslations, getLocale } from 'next-intl/server';
import Reveal from '@/components/Reveal';
import SocialLinks from '@/components/SocialLinks';
import { SERVICES, COMPANY, type NavItem } from '@/content/nav';

/* Футер по дизайн-системе: сплошной Oxford, «лист» с радиусом сверху (перекрывает предыдущий блок),
   чистая типографика колонок, лайм только на hover, огромный вордмарк-эхо hero внизу. DESIGN.md §4. */
export default async function Footer() {
  const t = await getTranslations();
  const locale = await getLocale();
  const label = (i: NavItem) => (i.key ? t(i.key) : i.label);

  return (
    <footer className="site-footer on-dark">
      <div className="site-footer__grid">
        <Reveal className="site-footer__brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-white.svg" alt="Key Entertainment" width={121} height={32} />
          <p className="site-footer__tag">{t('deck_tagline')}</p>
          <SocialLinks tone="dark" size={44} />
        </Reveal>

        <Reveal delay={80} className="site-footer__col">
          <p className="site-footer__title">{t('footer_services')}</p>
          <nav aria-label={t('footer_services')}>
            {SERVICES.map((i) => (
              <Link key={i.href} href={`/${locale}${i.href}`} className="footer-nav-link">
                {label(i)}
              </Link>
            ))}
          </nav>
        </Reveal>

        <Reveal delay={160} className="site-footer__col">
          <p className="site-footer__title">{t('footer_company')}</p>
          <nav aria-label={t('footer_company')}>
            {COMPANY.map((i) => (
              <Link key={i.href} href={`/${locale}${i.href === '/' ? '' : i.href}`} className="footer-nav-link">
                {label(i)}
              </Link>
            ))}
          </nav>
        </Reveal>

        <Reveal delay={240} className="site-footer__col site-footer__contacts">
          <p className="site-footer__title">{t('nav_contacts_upper')}</p>
          <a className="site-footer__big" href="mailto:info@keyent.kz">info@keyent.kz</a>
          <a className="site-footer__big" href="tel:+77010520606">+7 701 052 06 06</a>
          <p className="site-footer__legal" translate="no">
            ТОО «KEY ENTERTAINMENT»
            <br />
            БИН 231240023174
          </p>
        </Reveal>
      </div>

      <div className="site-footer__bar">
        <span>© {new Date().getFullYear()} Key Entertainment</span>
        <span className="site-footer__links">
          <Link href={`/${locale}/privacy`} className="footer-nav-link">{t('footer_privacy')}</Link>
          <Link href={`/${locale}/offer`} className="footer-nav-link">{t('footer_offer')}</Link>
        </span>
      </div>

      <Reveal className="site-footer__word">
        <span aria-hidden="true" translate="no">KEY</span>
        <span aria-hidden="true" translate="no">ENTERTAINMENT</span>
      </Reveal>
    </footer>
  );
}
