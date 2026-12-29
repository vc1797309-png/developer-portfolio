import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const publicDirectory = path.resolve(process.cwd(), 'dist/public');
const errors = [];

function collectHtml(directory) {
  return readdirSync(directory).flatMap((name) => {
    const filePath = path.join(directory, name);
    return statSync(filePath).isDirectory()
      ? collectHtml(filePath)
      : filePath.endsWith('.html') ? [filePath] : [];
  });
}

function firstMatch(value, expression) {
  return value.match(expression)?.[1] ?? '';
}

if (!existsSync(publicDirectory)) {
  throw new Error('Build output not found at dist/public. Run the site build first.');
}

const pages = collectHtml(publicDirectory);
for (const filePath of pages) {
  const html = readFileSync(filePath, 'utf8');
  const page = path.relative(publicDirectory, filePath).split(path.sep).join('/');
  const title = firstMatch(html, /<title\b[^>]*>([\s\S]*?)<\/title>/i).trim();
  const description = firstMatch(html, /<meta\s+name="description"\s+content="([^"]*)"/i).trim();
  const canonical = firstMatch(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const ogUrl = firstMatch(html, /<meta\s+property="og:url"\s+content="([^"]*)"/i);
  const robots = firstMatch(html, /<meta\s+name="robots"\s+content="([^"]*)"/i);
  if (!title) errors.push(`${page}: missing title`);
  if (!description || description.length < 50 || description.length > 200) errors.push(`${page}: missing or invalid meta description`);
  if (!robots.toLowerCase().includes('noindex') && !/^https:\/\//i.test(canonical)) errors.push(`${page}: indexable page needs an HTTPS canonical`);
  if (!robots.toLowerCase().includes('noindex') && canonical !== ogUrl) errors.push(`${page}: Open Graph URL must match canonical`);
  if (!robots.toLowerCase().includes('noindex') && (html.match(/<h1\b/gi) ?? []).length !== 1) errors.push(`${page}: expected one H1`);

  if (!robots.toLowerCase().includes('noindex') && (page === 'index.html' || page === path.join('en', 'index.html'))) {
    const isEnglish = page.startsWith('en/');
    const jsonLd = firstMatch(html, /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
    try {
      const structuredData = JSON.parse(jsonLd);
      const graph = Array.isArray(structuredData['@graph']) ? structuredData['@graph'] : [structuredData];
      const service = graph.find((node) => node['@type'] === 'ProfessionalService');
      const faqPage = graph.find((node) => node['@type'] === 'FAQPage');
      if (!service) {
        errors.push(`${page}: ProfessionalService structured data is missing`);
      } else {
        const address = service.address ?? {};
        const servedPlaces = (Array.isArray(service.areaServed) ? service.areaServed : [service.areaServed])
          .map((place) => typeof place === 'string' ? place : place?.name);
        const expectedCity = isEnglish ? 'Omsk' : 'Омск';
        const expectedCountry = isEnglish ? 'Russia' : 'Россия';
        const expectedRegion = isEnglish ? 'Omsk Oblast' : 'Омская область';
        if (service.telephone !== '+7 995 515 2981') errors.push(`${page}: ProfessionalService telephone is missing or incorrect`);
        if (address.addressLocality !== expectedCity || address.addressRegion !== expectedRegion) {
          errors.push(`${page}: ProfessionalService Omsk address is incomplete`);
        }
        if (!servedPlaces.includes(expectedCity) || !servedPlaces.includes(expectedCountry)) {
          errors.push(`${page}: ProfessionalService must serve Omsk and Russia`);
        }
      }
      if (!faqPage || !Array.isArray(faqPage.mainEntity) || faqPage.mainEntity.length === 0) {
        errors.push(`${page}: FAQPage structured data is missing questions`);
      }
    } catch {
      errors.push(`${page}: invalid or missing JSON-LD`);
    }
    if (!/name="geo\.region"\s+content="RU-OMS"/i.test(html) || !/name="geo\.placename"\s+content="Омск"/i.test(html)) {
      errors.push(`${page}: Omsk geo metadata is missing`);
    }
  }
}

const sitemapPath = path.join(publicDirectory, 'sitemap.xml');
const robotsPath = path.join(publicDirectory, 'robots.txt');
if (!existsSync(sitemapPath)) errors.push('sitemap.xml: file is missing');
if (!existsSync(robotsPath)) errors.push('robots.txt: file is missing');
if (existsSync(sitemapPath)) {
  const sitemap = readFileSync(sitemapPath, 'utf8');
  const urls = [...sitemap.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)].map((match) => match[1].trim());
  if (!urls.length) errors.push('sitemap.xml: no URLs found');
  if (new Set(urls).size !== urls.length) errors.push('sitemap.xml: duplicate URLs found');
  for (const url of urls) {
    if (!/^https:\/\//i.test(url)) errors.push(`sitemap.xml: non-HTTPS URL ${url}`);
  }
}
if (existsSync(robotsPath) && !/^\s*Sitemap:\s*\S+/im.test(readFileSync(robotsPath, 'utf8'))) {
  errors.push('robots.txt: missing Sitemap directive');
}

if (errors.length) {
  console.error(`FAIL developer-portfolio: ${errors.length} SEO issue(s) across ${pages.length} HTML page(s).`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exitCode = 1;
} else {
  console.log(`PASS developer-portfolio: ${pages.length} HTML page(s) have SEO metadata and sitemap.`);
}
