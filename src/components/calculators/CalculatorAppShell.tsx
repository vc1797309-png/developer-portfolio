import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, Braces, Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioCopy, type Language } from '@/lib/portfolio-copy';
import { hrefFor, localizedCalculatorPath } from '@/lib/calculator-routes';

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
            <a href={hrefFor('/#process')} onClick={() => setMenuOpen(false)}>{copy.nav.process}</a>
            <a href={hrefFor('/#pricing')} onClick={() => setMenuOpen(false)}>{copy.nav.pricing}</a>
            <a href={hrefFor('/#benefits')} onClick={() => setMenuOpen(false)}>{copy.nav.benefits}</a>
            <a href={hrefFor('/#about')} onClick={() => setMenuOpen(false)}>{copy.nav.about}</a>
            <a className="is-active" href={hrefFor(language === 'en' ? '/en/calculators/' : '/calculators/')} aria-current="page">
              {copy.nav.calculators}
            </a>
            <a className="nav-contact" href={hrefFor('/#contact')} onClick={() => setMenuOpen(false)}>
              {copy.nav.contact} <ArrowUpRight size={14} />
            </a>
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
