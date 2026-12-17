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
  const [{ default: App }, { ErrorBoundary }] = await Promise.all([
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/src/components/error-boundary.tsx'),
  ]);
  const { portfolioCopy } = await vite.ssrLoadModule('/src/lib/portfolio-copy.ts');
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
          address: { '@type': 'PostalAddress', addressLocality: isEnglish ? 'Omsk' : 'Омск', addressCountry: 'RU' },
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
          provider: { '@id': `${pageUrl}#person` },
          areaServed: { '@type': 'City', name: isEnglish ? 'Omsk' : 'Омск' },
          serviceType: isEnglish
            ? ['Landing pages', 'Business websites', 'Reference guides and catalogs']
            : ['Лендинги', 'Сайты-визитки', 'Справочники и каталоги'],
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

  await renderPage('ru', siteBase, outputPath);
  await renderPage('en', englishUrl, path.join(projectRoot, 'dist/public/en/index.html'));

  for (const fileName of ['robots.txt', 'sitemap.xml']) {
    const filePath = path.join(projectRoot, 'dist/public', fileName);
    let content = await readFile(filePath, 'utf8');
    content = content.replaceAll(`${fallbackSiteUrl}/`, siteBase);
    if (fileName === 'sitemap.xml') {
      const buildDate = new Date().toISOString().slice(0, 10);
      content = content.replace(/<lastmod>[^<]+<\/lastmod>/g, `<lastmod>${buildDate}</lastmod>`);
    }
    await writeFile(filePath, content, 'utf8');
  }

  console.log('Pre-rendered Russian and English portfolio pages.');
} finally {
  await vite.close();
}
