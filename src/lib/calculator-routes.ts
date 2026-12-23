export type CalculatorRoute = {
  language: 'ru' | 'en';
  routePath: string;
  slug?: 'remont-kvartir' | 'auto-detailing';
};

export function getCalculatorRoute(pathname: string): CalculatorRoute | null {
  const segments = pathname.split('/').filter(Boolean);
  const calculatorIndex = segments.lastIndexOf('calculators');
  if (calculatorIndex < 0) return null;

  const language = segments[calculatorIndex - 1] === 'en' ? 'en' : 'ru';
  const rawSlug = segments[calculatorIndex + 1];
  const slug = rawSlug === 'remont-kvartir' || rawSlug === 'auto-detailing' ? rawSlug : undefined;
  const prefix = language === 'en' ? '/en' : '';
  const routePath = `${prefix}/calculators${slug ? `/${slug}` : ''}/`;

  return { language, routePath, slug };
}

export function hrefFor(path: string): string {
  const base = import.meta.env.BASE_URL;
  const normalizedPath = path.replace(/^\/+/, '');
  return `${base}${normalizedPath}`;
}

export function localizedCalculatorPath(
  language: 'ru' | 'en',
  routePath: string,
): string {
  const cleanPath = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  const withoutEnglishPrefix = cleanPath.replace(/^en\//, '');
  return language === 'en'
    ? `en/${withoutEnglishPrefix}/`
    : `${withoutEnglishPrefix}/`;
}
