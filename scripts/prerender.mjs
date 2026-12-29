import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

process.env.NODE_ENV = 'production';

const projectRoot = process.cwd();
const outputPath = path.join(projectRoot, 'dist/public/index.html');
const fallbackSiteUrl = 'https://developer-omsk.ru';
const SITE_URL = process.env.SITE_URL ?? fallbackSiteUrl;
const siteOrigin = SITE_URL.replace(/\/+$/, '');
const basePath = process.env.PORTFOLIO_BASE_PATH ?? '/';
const siteBase = new URL(basePath.endsWith('/') ? basePath : `${basePath}/`, `${siteOrigin}/`).toString();
const vite = await createServer({
  configFile: path.join(projectRoot, 'vite.config.ts'),
  mode: 'production',
  appType: 'custom',
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false },
});

try {
  const [{ default: App }, { ErrorBoundary }, { faqQuestionsByLanguage }, { portfolioCopy }] = await Promise.all([
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/src/components/error-boundary.tsx'),
    vite.ssrLoadModule('/src/components/russian-trust-sections.tsx'),
    vite.ssrLoadModule('/src/lib/portfolio-copy.ts'),
  ]);
  const htmlTemplate = await readFile(outputPath, 'utf8');
  const englishUrl = new URL('en/', siteBase).toString();
  const publishedProjectUrls = {
    '01': 'https://ponyatny-computer.netlify.app/',
    '02': 'https://stolyarnaya-masterskaya.netlify.app/',
    '03': 'https://zdorov-snowy.vercel.app/',
    '04': 'https://chisty-chertozh-wood-hayp.bolt.host/',
    '05': 'https://app-01a220a2-8943-7cb2-ab3d-ceea1fcb13a0-storage.website.yandexcloud.net/',
  };

  const structuredData = (language, pageUrl) => {
    const isEnglish = language === 'en';
    const fullName = isEnglish ? 'Vladislav Bulov' : 'Владислав Булов';
    const pageDescription = portfolioCopy[language].seo.description;
    const isHomePage = pageUrl === siteBase || pageUrl === englishUrl;
    const faqPage = {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqQuestionsByLanguage[language].map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    };
    const projectWorks = Object.entries(portfolioCopy[language].projects.items).map(([id, project]) => {
      const url = publishedProjectUrls[id];
      return {
        '@type': 'CreativeWork',
        '@id': `${url}#portfolio-project`,
        name: project.title,
        description: project.description,
        url,
        inLanguage: 'ru-RU',
      };
    });
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Person',
          '@id': `${pageUrl}#person`,
          name: fullName,
          alternateName: isEnglish ? 'Владислав Булов' : 'Vladislav Bulov',
          givenName: isEnglish ? 'Vladislav' : 'Владислав',
          familyName: isEnglish ? 'Bulov' : 'Булов',
          url: pageUrl,
          jobTitle: isEnglish ? 'Freelance web developer' : 'Фрилансер по созданию сайтов',
          address: {
            '@type': 'PostalAddress',
            addressLocality: isEnglish ? 'Omsk' : 'Омск',
            addressRegion: isEnglish ? 'Omsk Oblast' : 'Омская область',
            addressCountry: 'RU',
          },
          email: 'tsf@chvladisl.ru',
          description: pageDescription,
          knowsAbout: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vite', 'Tailwind CSS', 'PWA', 'SEO'],
          sameAs: ['https://github.com/vc1797309-png'],
        },
        {
          '@type': 'ProfessionalService',
          '@id': `${pageUrl}#professional-service`,
          name: isEnglish ? 'Website development for small businesses' : 'Разработка сайтов для малого бизнеса',
          url: pageUrl,
          telephone: '+7 995 515 2981',
          provider: { '@id': `${pageUrl}#person` },
          address: {
            '@type': 'PostalAddress',
            addressLocality: isEnglish ? 'Omsk' : 'Омск',
            addressRegion: isEnglish ? 'Omsk Oblast' : 'Омская область',
            addressCountry: 'RU',
          },
          areaServed: [
            { '@type': 'City', name: isEnglish ? 'Omsk' : 'Омск' },
            { '@type': 'Country', name: isEnglish ? 'Russia' : 'Россия' },
          ],
          serviceType: isEnglish
            ? ['Landing pages', 'Business websites', 'Product and service catalogs', 'Basic CRM and lead tracking', 'Industry B2B systems / ERP']
            : ['Лендинги', 'Сайты компаний', 'Каталоги товаров и услуг', 'Базовая CRM и учёт заявок', 'Отраслевые B2B-системы и ERP'],
        },
        {
          '@type': 'WebSite',
          '@id': `${pageUrl}#website`,
          name: isEnglish ? 'Vladislav Bulov — Web Developer Portfolio' : 'Портфолио Владислава Булова',
          url: pageUrl,
          inLanguage: isEnglish ? 'en' : 'ru-RU',
          publisher: { '@id': `${pageUrl}#person` },
        },
        ...projectWorks,
        ...(isHomePage ? [faqPage] : []),
      ],
    };
  };

  const localizeShell = (template, language, pageUrl) => {
    const copy = portfolioCopy[language];
    const htmlLanguage = language === 'en' ? 'en' : 'ru';
    const locale = language === 'en' ? 'en_US' : 'ru_RU';
    const siteName = language === 'en' ? 'Vladislav Bulov — Portfolio' : 'Портфолио Владислава Булова';
    const imageAlt = language === 'en'
      ? 'Web developer portfolio of Vladislav Bulov in Omsk'
      : 'Портфолио веб-разработчика Владислава Булова из Омска';
    let html = template
      .replaceAll(`${fallbackSiteUrl}/`, siteBase)
      .replace(/<html lang="[^"]*">/, `<html lang="${htmlLanguage}">`)
      .replace(/<title>[^<]*<\/title>/, `<title>${copy.seo.title}</title>`)
      .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${copy.seo.description}" />`)
      .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${pageUrl}" />`)
      .replace(/<link rel="sitemap" type="application\/xml" href="[^"]*" \/>/, `<link rel="sitemap" type="application/xml" href="${siteBase}sitemap.xml" />`)
      .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${copy.seo.title}" />`)
      .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${copy.seo.ogDescription}" />`)
      .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${pageUrl}" />`)
      .replace(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${siteBase}og-portfolio.png" />`)
      .replace(/<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${locale}" />`)
      .replace(/<meta property="og:site_name" content="[^"]*" \/>/, `<meta property="og:site_name" content="${siteName}" />`)
      .replace(/<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${imageAlt}" />`)
      .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${copy.seo.title}" />`)
      .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${copy.seo.ogDescription}" />`)
      .replace(/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${siteBase}og-portfolio.png" />`)
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(structuredData(language, pageUrl))}</script>`);

    const alternates = [
      `<link rel="alternate" hreflang="ru" href="${siteBase}" />`,
      `<link rel="alternate" hreflang="en" href="${englishUrl}" />`,
      `<link rel="alternate" hreflang="x-default" href="${siteBase}" />`,
    ].join('\n    ');
    html = html.replace('</head>', `    ${alternates}\n  </head>`);
    return html;
  };

  const renderPage = async (language, pageUrl, targetPath) => {
    const markup = renderToString(
      React.createElement(ErrorBoundary, null, React.createElement(App, { initialLanguage: language })),
    );
    const shell = localizeShell(htmlTemplate, language, pageUrl);
    let prerenderedHtml = shell.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    const relativeBase = language === 'en' ? '../' : './';
    prerenderedHtml = prerenderedHtml.replace(
      /((?:href|src|srcset)=")([^"]*)"/gi,
      (_, attribute, value) => {
        const relativeValue = value
          .replace(/(^|,\s*)\/(?=[^/])/g, `$1${relativeBase}`)
          .replace(/(^|,\s*)\.\/(?=[^/])/g, `$1${relativeBase}`)
          .replace(/(^|,\s*)\/(?=$|[\s,])/g, `$1${relativeBase}`);
        return `${attribute}${relativeValue}"`;
      },
    );
    if (prerenderedHtml === shell) {
      throw new Error(`Could not render ${language} page into the #root shell.`);
    }
    await mkdir(path.dirname(targetPath), { recursive: true });
    await writeFile(targetPath, prerenderedHtml, 'utf8');
  };

  const [
    { CalculatorAppShell },
    { CalculatorCatalogPage },
    { CalculatorToolPage },
    { resolveCalculatorHref, calculatorSlugs },
    { getCalculatorSeo },
  ] = await Promise.all([
    vite.ssrLoadModule('/src/components/calculators/CalculatorAppShell.tsx'),
    vite.ssrLoadModule('/src/components/calculators/CalculatorCatalogPage.tsx'),
    vite.ssrLoadModule('/src/components/calculators/CalculatorToolPage.tsx'),
    vite.ssrLoadModule('/src/lib/calculator-routes.ts'),
    vite.ssrLoadModule('/src/lib/calculator-seo.ts'),
  ]);

  const calculatorPages = [
    {
      language: 'ru',
      routePath: '/calculators/',
      relativeDirectory: 'calculators',
      baseHref: '../',
      type: 'catalog',
    },
    {
      language: 'en',
      routePath: '/en/calculators/',
      relativeDirectory: 'en/calculators',
      baseHref: '../../',
      type: 'catalog',
    },
    ...calculatorSlugs.flatMap((slug) => [
      {
        language: 'ru',
        routePath: `/calculators/${slug}/`,
        relativeDirectory: `calculators/${slug}`,
        baseHref: '../../',
        type: 'tool',
        slug,
      },
      {
        language: 'en',
        routePath: `/en/calculators/${slug}/`,
        relativeDirectory: `en/calculators/${slug}`,
        baseHref: '../../../',
        type: 'tool',
        slug,
      },
    ]),
  ];

  const renderCalculatorPage = async ({ language, routePath, relativeDirectory, baseHref, type, slug }) => {
    const english = language === 'en';
    const pageUrl = new URL(routePath.replace(/^\//, ''), siteBase).toString();
    const hrefFor = (targetPath) => resolveCalculatorHref(targetPath, routePath, './');
    const { title: pageTitle, description: pageDescription } = getCalculatorSeo(language, slug);
    const activePage = type === 'catalog'
      ? React.createElement(CalculatorCatalogPage, { language, hrefFor })
      : React.createElement(CalculatorToolPage, {
          language,
          slug,
          hrefFor,
          onInquiry: async () => undefined,
          onDownloadPdf: async () => undefined,
        });
    const markup = renderToString(
      React.createElement(
        CalculatorAppShell,
        { language, routePath, hrefFor },
        React.createElement(React.Suspense, { fallback: null }, activePage),
      ),
    );
    let pageHtml = localizeShell(htmlTemplate, language, pageUrl);
    pageHtml = pageHtml
      .replace(/<title>[^<]*<\/title>/, `<title>${pageTitle}</title>`)
      .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${pageDescription}" />`)
      .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${pageTitle}" />`)
      .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${pageDescription}" />`)
      .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${pageTitle}" />`)
      .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${pageDescription}" />`);

    const ruAlternate = new URL(routePath.replace(/^\/en\//, '/').replace(/^\//, ''), siteBase).toString();
    const enAlternate = new URL(routePath.startsWith('/en/')
      ? routePath.replace(/^\//, '')
      : `en${routePath}`, siteBase).toString();
    const alternates = [
      `<link rel="alternate" hreflang="ru" href="${ruAlternate}" />`,
      `<link rel="alternate" hreflang="en" href="${enAlternate}" />`,
      `<link rel="alternate" hreflang="x-default" href="${ruAlternate}" />`,
    ].join('\n    ');
    pageHtml = pageHtml.replace(
      /<link rel="alternate" hreflang="ru"[^>]*>\s*<link rel="alternate" hreflang="en"[^>]*>\s*<link rel="alternate" hreflang="x-default"[^>]*>/,
      alternates,
    );

    const structuredPage = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: pageTitle,
      description: pageDescription,
      url: pageUrl,
      inLanguage: english ? 'en' : 'ru-RU',
      isPartOf: { '@id': `${siteBase}#website` },
    };
    pageHtml = pageHtml.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">${JSON.stringify(structuredPage)}</script>`,
    );
    pageHtml = pageHtml.replace('<head>', `<head>\n    <base href="${baseHref}" />`);
    const baseTagPosition = pageHtml.indexOf('<base href=');
    const firstResourcePosition = Math.min(
      ...['<link rel="icon"', '<link rel="stylesheet"', '<script type="module"'].map((marker) => {
        const position = pageHtml.indexOf(marker);
        return position < 0 ? Number.POSITIVE_INFINITY : position;
      }),
    );
    if (baseTagPosition < 0 || baseTagPosition > firstResourcePosition) {
      throw new Error(`The calculator base URL must precede asset references: ${routePath}`);
    }
    pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);

    const targetPath = path.join(projectRoot, 'dist/public', relativeDirectory, 'index.html');
    await mkdir(path.dirname(targetPath), { recursive: true });
    await writeFile(targetPath, pageHtml, 'utf8');
  };

  await renderPage('ru', siteBase, outputPath);
  await renderPage('en', englishUrl, path.join(projectRoot, 'dist/public/en/index.html'));
  for (const page of calculatorPages) await renderCalculatorPage(page);

  for (const fileName of ['robots.txt', 'sitemap.xml']) {
    const filePath = path.join(projectRoot, 'dist/public', fileName);
    let content = await readFile(filePath, 'utf8');
    content = content.replaceAll(`${fallbackSiteUrl}/`, siteBase);
    if (fileName === 'sitemap.xml') {
      const buildDate = new Date().toISOString().slice(0, 10);
      const missingCalculatorEntries = calculatorPages
        .map((page) => {
          const pageUrl = new URL(page.routePath.replace(/^\//, ''), siteBase).toString();
          if (content.includes(`<loc>${pageUrl}</loc>`)) return '';
          const alternateFor = (language) => calculatorPages.find((candidate) =>
            candidate.language === language && candidate.type === page.type && candidate.slug === page.slug,
          );
          const ruPage = alternateFor('ru');
          const enPage = alternateFor('en');
          const ruUrl = new URL(ruPage.routePath.replace(/^\//, ''), siteBase).toString();
          const enUrl = new URL(enPage.routePath.replace(/^\//, ''), siteBase).toString();
          return [
            '  <url>',
            `    <loc>${pageUrl}</loc>`,
            `    <xhtml:link rel="alternate" hreflang="ru" href="${ruUrl}" />`,
            `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${ruUrl}" />`,
            `    <lastmod>${buildDate}</lastmod>`,
            '    <changefreq>monthly</changefreq>',
            `    <priority>${page.type === 'catalog' ? '0.9' : page.language === 'ru' ? '0.8' : '0.7'}</priority>`,
            '  </url>',
          ].join('\n');
        })
        .filter(Boolean)
        .join('\n');
      if (missingCalculatorEntries) {
        content = content.replace('</urlset>', `${missingCalculatorEntries}\n</urlset>`);
      }
      content = content.replace(/<lastmod>[^<]+<\/lastmod>/g, `<lastmod>${buildDate}</lastmod>`);
    }
    await writeFile(filePath, content, 'utf8');
  }

  console.log('Pre-rendered Russian and English portfolio and calculator pages.');
} finally {
  await vite.close();
}
