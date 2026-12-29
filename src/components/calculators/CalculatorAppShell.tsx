import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, Braces, ChevronDown, Menu, MessageCircle, Moon, Sun, X } from 'lucide-react';
import { portfolioCopy, type Language } from '@/lib/portfolio-copy';
import { localizedCalculatorPath } from '@/lib/calculator-routes';
import { EMAIL_ADDRESS, TELEGRAM_ENABLED } from '@/lib/contact-links';
import { Toaster } from 'sonner';
import DynamicContactLink from '@/components/dynamic-contact-link';

const contactPhone = '+7 995 515 2981';

type CalculatorAppShellProps = {
  language: Language;
  routePath: string;
  hrefFor: (path: string) => string;
  children: ReactNode;
};

export function CalculatorAppShell({ language, routePath, hrefFor, children }: CalculatorAppShellProps) {
  const copy = portfolioCopy[language];
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const contactId = useId();
  const contactRef = useRef<HTMLDivElement>(null);
  const contactTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!contactOpen) return;
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !contactRef.current?.contains(event.target)) setContactOpen(false);
    };
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setContactOpen(false);
      contactTriggerRef.current?.focus();
    };
    document.addEventListener('pointerdown', closeOnOutsidePointer);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [contactOpen]);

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
          <a className="brand" href={hrefFor('/')} aria-label={copy.nav.home} data-testid="calculator-home-logo">
            <img
              className="brand-logo-mark"
              src={hrefFor(theme === 'dark' ? '/brand-vladislav-mark-dark.svg' : '/brand-vladislav-mark.svg')}
              alt=""
              aria-hidden="true"
            />
          </a>
          <a className="calculator-home-link" href={hrefFor('/')} data-testid="calculator-home-link">
            <span aria-hidden="true">←</span>{language === 'ru' ? 'На главную' : 'Portfolio home'}
          </a>
          <div className={`nav-links${menuOpen ? ' is-open' : ''}`} id="primary-links">
            <a href={hrefFor('/#business-concepts')} onClick={() => setMenuOpen(false)}>{copy.nav.projects}</a>
            <a href={hrefFor('/#b2b-concepts')} onClick={() => setMenuOpen(false)}>{copy.nav.crm}</a>
            <a href={hrefFor('/#cost-estimator')} onClick={() => setMenuOpen(false)}>{copy.nav.calculator}</a>
            <a href={hrefFor('/#pricing')} onClick={() => setMenuOpen(false)}>{copy.nav.pricing}</a>
            <a href={hrefFor('/#contact')} onClick={() => setMenuOpen(false)}>{copy.nav.contact}</a>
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
            <div className="quick-contact-menu calculator-header-contact" ref={contactRef}>
              <button
                ref={contactTriggerRef}
                className="button button-secondary quick-contact-trigger"
                type="button"
                aria-label={language === 'ru' ? 'Связаться' : 'Contact'}
                aria-expanded={contactOpen}
                aria-controls={contactId}
                onClick={() => setContactOpen((open) => !open)}
                data-testid="calculator-contact-trigger"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>{language === 'ru' ? 'Связаться' : 'Contact'}</span>
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              {contactOpen && (
                <div className="quick-contact-panel" id={contactId} role="group" aria-label={language === 'ru' ? 'Выберите канал связи' : 'Choose a contact channel'} data-testid="calculator-contact-popover">
                  <DynamicContactLink channel="max" onClick={() => setContactOpen(false)} testId="calculator-contact-max">{copy.nav.max}</DynamicContactLink>
                  <a href={`mailto:${EMAIL_ADDRESS}`} onClick={() => setContactOpen(false)} data-testid="calculator-contact-email">{copy.contact.email}</a>
                  {TELEGRAM_ENABLED
                    ? <DynamicContactLink channel="telegram" onClick={() => setContactOpen(false)} testId="calculator-contact-telegram">{copy.contact.telegram}</DynamicContactLink>
                    : <span aria-disabled="true">{copy.contact.telegramUnavailable}</span>}
                  <DynamicContactLink channel="whatsapp" message={language === 'ru' ? 'Здравствуйте! Хочу сайт' : 'Hello! I’d like a website.'} onClick={() => setContactOpen(false)} testId="calculator-contact-whatsapp">{copy.nav.whatsapp}</DynamicContactLink>
                  <DynamicContactLink channel="phone" onClick={() => setContactOpen(false)} testId="calculator-contact-phone">{contactPhone}</DynamicContactLink>
                </div>
              )}
            </div>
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
        <div className="container footer-inner calculator-footer-inner">
          <div className="calculator-footer-column calculator-footer-identity">
            <a className="footer-brand" href={hrefFor('/')}>
              <span className="brand-mark" aria-hidden="true"><Braces size={15} /></span>
              <span>{copy.footer.brand}</span>
            </a>
            <span className="footer-note">{copy.footer.note}</span>
            <a className="footer-github" href="https://github.com/vc1797309-png" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
          <div className="calculator-footer-column calculator-footer-navigation">
            <span className="calculator-footer-label">{language === 'ru' ? 'Навигация' : 'Navigation'}</span>
            <a href={hrefFor(language === 'en' ? '/en/calculators/' : '/calculators/')} aria-current="page">{copy.nav.calculators}</a>
            <a className="back-top" href="#top" aria-label={copy.footer.backTopAria}>{copy.footer.backTop} <ArrowUpRight size={14} /></a>
          </div>
          <div className="calculator-footer-column calculator-footer-contacts">
            <span className="calculator-footer-label">{language === 'ru' ? 'Контакты' : 'Contact'}</span>
            <div className="footer-contact-links" aria-label={language === 'ru' ? 'Контакты' : 'Contact links'}>
              <DynamicContactLink className="footer-primary-contact" channel="max">{copy.nav.max}</DynamicContactLink>
              <a className="footer-primary-contact" href={`mailto:${EMAIL_ADDRESS}`}>{copy.contact.email}</a>
              <DynamicContactLink channel="whatsapp" message={language === 'ru' ? 'Здравствуйте! Хочу сайт' : 'Hello! I’d like a website.'}>{copy.nav.whatsapp}</DynamicContactLink>
              {TELEGRAM_ENABLED
                ? <DynamicContactLink channel="telegram">{copy.contact.telegram}</DynamicContactLink>
                : <span aria-disabled="true">{copy.contact.telegramUnavailable}</span>}
              <DynamicContactLink className="calculator-footer-phone" channel="phone">{contactPhone}</DynamicContactLink>
            </div>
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
          </div>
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
