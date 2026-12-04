import Link from 'next/link';
import { getTranslations, getLocale } from 'next-intl/server';
import Reveal from '@/components/Reveal';
import SocialLinks from '@/components/SocialLinks';
import { COOPERATED } from '@/content/cooperated';
import { SERVICES, COMPANY, type NavItem } from '@/content/nav';

/* Футер: бегущая строка с артистами (контур), слоган как в hero, крупные контакты,
   полная навигация шапки, юридические ссылки на языке страницы. */
export default async function Footer() {
  const t = await getTranslations();
  const locale = await getLocale();
  const label = (i: NavItem) => (i.key ? t(i.key) : i.label);
  const artists = COOPERATED.artists.filter((a) => /^[A-Za-z0-9 .&'’-]+$/.test(a)).slice(0, 24);
  const run = (k: string) => (
    <span key={k} className="footer-marquee__run">
      {artists.map((a, n) => (
        <span className="footer-marquee-item" key={`${k}-${n}`} translate="no">
          {a}
          <i />
        </span>
      ))}
    </span>
  );

  return (
    <footer className="site-footer on-dark">
      <div className="footer-marquee" aria-hidden="true">
        <div className="footer-marquee-track">
          {run('a')}
          {run('b')}
        </div>
      </div>

      <div className="site-footer__grid">
        <Reveal className="site-footer__brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-white.svg" alt="Key Entertainment" width={121} height={32} />
          <p className="site-footer__tag">{t('deck_tagline')}</p>
          <SocialLinks tone="dark" size={44} />
        </Reveal>

        <Reveal delay={100} className="site-footer__contacts">
          <p className="site-footer__title">{t('nav_contacts_upper')}</p>
          <a className="site-footer__big" href="mailto:info@keyent.kz">info@keyent.kz</a>
          <a className="site-footer__big" href="tel:+77783520000">+7 778 352 00 00</a>
          <p className="site-footer__legal" translate="no">
            ТОО «KEY ENTERTAINMENT»
            <br />
            БИН 231240023174
          </p>
        </Reveal>

        <Reveal delay={200} className="site-footer__nav">
          <div>
            <p className="site-footer__title">{t('footer_services')}</p>
            <nav aria-label={t('footer_services')}>
              {SERVICES.map((i) => (
                <Link key={i.href} href={`/${locale}${i.href}`} className="footer-nav-link">
                  {label(i)}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <p className="site-footer__title">{t('footer_company')}</p>
            <nav aria-label={t('footer_company')}>
              {COMPANY.map((i) => (
                <Link key={i.href} href={`/${locale}${i.href === '/' ? '' : i.href}`} className="footer-nav-link">
                  {label(i)}
                </Link>
              ))}
            </nav>
          </div>
        </Reveal>
      </div>

      <div className="site-footer__bar">
        <span>© {new Date().getFullYear()} Key Entertainment</span>
        <span className="site-footer__links">
          <Link href={`/${locale}/privacy`} className="footer-nav-link">{t('footer_privacy')}</Link>
          <Link href={`/${locale}/offer`} className="footer-nav-link">{t('footer_offer')}</Link>
        </span>
      </div>
    </footer>
  );
}
