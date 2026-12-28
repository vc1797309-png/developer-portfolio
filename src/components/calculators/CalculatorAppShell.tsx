import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, Braces, Mail, Menu, MessageCircle, Moon, Phone, Send, Sun, X } from 'lucide-react';
import { portfolioCopy, type Language } from '@/lib/portfolio-copy';
import { hrefFor, localizedCalculatorPath } from '@/lib/calculator-routes';
import { EMAIL_ADDRESS, MAX_URL, TELEGRAM_URL } from '@/lib/contact-links';
import { Toaster } from 'sonner';

const contactPhone = '+7 995 515 2981';
const whatsappUrl = 'https://wa.me/79955152981';

type CalculatorAppShellProps = {
  language: Language;
  routePath: string;
  children: ReactNode;
};

export function CalculatorAppShell({ language, routePath, children }: CalculatorAppShellProps) {
  const copy = portfolioCopy[language];
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem('developer-portfolio-theme') === 'dark') {
        setTheme('dark');
      }
    } catch {
      // The default theme remains available if local storage is blocked.
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('developer-portfolio-theme', theme);
    } catch {
      // Theme selection still works for the current page.
    }
  }, [theme]);

  const languagePath = localizedCalculatorPath(language === 'ru' ? 'en' : 'ru', routePath);

  return (
    <div className="portfolio calculators-portfolio" id="top" data-theme={theme}>
      <header className="site-header">
        <nav className="container nav-bar" aria-label={copy.nav.aria}>
          <a className="brand" href={hrefFor('/')} aria-label={copy.nav.home}>
            <img
              className="brand-logo-mark"
              src={hrefFor(theme === 'dark' ? '/brand-vladislav-mark-dark.svg' : '/brand-vladislav-mark.svg')}
              alt=""
              aria-hidden="true"
            />
          </a>
          <div className={`nav-links${menuOpen ? ' is-open' : ''}`} id="primary-links">
            <a href={hrefFor('/#business-concepts')} onClick={() => setMenuOpen(false)}>{copy.nav.projects}</a>
            <a href={hrefFor('/#b2b-concepts')} onClick={() => setMenuOpen(false)}>{copy.nav.crm}</a>
            <a href={hrefFor('/#cost-estimator')} onClick={() => setMenuOpen(false)}>{copy.nav.calculator}</a>
            <a href={hrefFor('/#pricing')} onClick={() => setMenuOpen(false)}>{copy.nav.pricing}</a>
            <a href={hrefFor('/#contact')} onClick={() => setMenuOpen(false)}>{copy.nav.contact}</a>
            <div className="nav-contact-actions">
              <a className="button button-primary nav-max" href={MAX_URL} target="_blank" rel="noopener noreferrer">{copy.nav.max} <ArrowUpRight size={15} /></a>
              <a className="button button-secondary nav-email" href={`mailto:${EMAIL_ADDRESS}`}>{copy.contact.email} <ArrowUpRight size={15} /></a>
              {TELEGRAM_URL.trim()
                ? <a className="button button-secondary telegram-action nav-telegram nav-secondary-channel" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">{copy.contact.telegram} <ArrowUpRight size={15} /></a>
                : <button className="button button-secondary telegram-action nav-telegram nav-secondary-channel" type="button" disabled title={copy.contact.telegramUnavailable}>{copy.contact.telegram} <ArrowUpRight size={15} /></button>}
              <a className="nav-secondary-channel nav-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">{copy.nav.whatsapp}</a>
              <a className="nav-phone" href="tel:+79955152981" aria-label={`${language === 'ru' ? 'Позвонить' : 'Call'} ${contactPhone}`}>{contactPhone}</a>
            </div>
          </div>
          <div className="header-actions">
            <a className="language-toggle" href={hrefFor(languagePath)} lang={language === 'ru' ? 'en' : 'ru'} aria-label={copy.language.linkLabel}>
              {copy.language.switchLabel}
            </a>
            <button
              className="theme-toggle"
              type="button"
              aria-label={theme === 'light' ? copy.theme.switchToDark : copy.theme.switchToLight}
              title={theme === 'light' ? copy.theme.switchToDark : copy.theme.switchToLight}
              aria-pressed={theme === 'dark'}
              onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
              data-testid="button-theme-toggle"
            >
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <a className="header-quick-contact header-quick-priority" href={MAX_URL} target="_blank" rel="noopener noreferrer" aria-label={copy.nav.max}><MessageCircle size={17} aria-hidden="true" /></a>
            <a className="header-quick-contact header-quick-priority" href={`mailto:${EMAIL_ADDRESS}`} aria-label={copy.contact.email}><Mail size={17} aria-hidden="true" /></a>
            {TELEGRAM_URL.trim()
              ? <a className="header-quick-contact header-quick-secondary" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label={copy.contact.telegram}><Send size={17} aria-hidden="true" /></a>
              : <button className="header-quick-contact header-quick-secondary" type="button" disabled aria-label={copy.contact.telegramUnavailable}><Send size={17} aria-hidden="true" /></button>}
            <a className="header-quick-contact header-quick-secondary" href="tel:+79955152981" aria-label={`${language === 'ru' ? 'Позвонить' : 'Call'} ${contactPhone}`}><Phone size={17} aria-hidden="true" /></a>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="primary-links"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {children}

      <footer className="footer">
        <div className="container footer-inner">
          <a className="footer-brand" href={hrefFor('/')}>
            <span className="brand-mark" aria-hidden="true"><Braces size={15} /></span>
            <span>{copy.footer.brand}</span>
          </a>
          <a href={hrefFor(language === 'en' ? '/en/calculators/' : '/calculators/')} aria-current="page">
            {copy.nav.calculators}
          </a>
          <div className="footer-contact-links" aria-label={language === 'ru' ? 'Контакты' : 'Contact links'}>
            <a className="footer-primary-contact" href={MAX_URL} target="_blank" rel="noopener noreferrer">{copy.nav.max}</a>
            <a className="footer-primary-contact" href={`mailto:${EMAIL_ADDRESS}`}>{copy.contact.email}</a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">{copy.nav.whatsapp}</a>
            {TELEGRAM_URL.trim()
              ? <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">{copy.contact.telegram}</a>
              : <span aria-disabled="true">{copy.contact.telegramUnavailable}</span>}
            <a href="tel:+79955152981">{contactPhone}</a>
          </div>
          <a className="footer-github" href="https://github.com/vc1797309-png" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a
            className="footer-metrika"
            href="https://metrika.yandex.ru/stat/?id=115118161&from=informer"
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label={language === 'en' ? 'Open Yandex Metrica statistics' : 'Открыть статистику Яндекс.Метрики'}
          >
            <span className="footer-metrika-label" aria-hidden="true">
              {language === 'en' ? 'Yandex Metrica' : 'Яндекс.Метрика'}
            </span>
          </a>
          <span className="footer-note">{copy.footer.note}</span>
          <a className="back-top" href="#top" aria-label={copy.footer.backTopAria}>
            {copy.footer.backTop} <ArrowUpRight size={14} />
          </a>
      <Toaster position="top-center" theme={theme} />
        </div>
      </footer>
    </div>
  );
}

export function CalculatorRouteFallback({ language }: { language: Language }) {
  return (
    <main className="calc-page" aria-live="polite">
      <div className="calc-shell">
        <p className="calc-eyebrow">{language === 'ru' ? 'Калькуляторы' : 'Calculators'}</p>
        <p className="calc-section-copy">{language === 'ru' ? 'Загрузка калькулятора…' : 'Loading calculator…'}</p>
      </div>
    </main>
  );
}
