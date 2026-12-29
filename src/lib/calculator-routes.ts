export type CalculatorRoute = {
  language: 'ru' | 'en';
  routePath: string;
  slug?: CalculatorSlug;
};

export const calculatorSlugs = [
  'remont-kvartir',
  'auto-detailing',
  'spectehnika-omsk',
  'mebel-zakaz',
  'zabory-vorota',
  'cleaning-omsk',
] as const;

export type CalculatorSlug = typeof calculatorSlugs[number];

const calculatorSlugSet: ReadonlySet<string> = new Set(calculatorSlugs);

export function getCalculatorRoute(pathname: string): CalculatorRoute | null {
  const segments = pathname.split('/').filter(Boolean);
  const calculatorIndex = segments.lastIndexOf('calculators');
  if (calculatorIndex < 0) return null;

  const language = segments[calculatorIndex - 1] === 'en' ? 'en' : 'ru';
  const rawSlug = segments[calculatorIndex + 1];
  const slug = rawSlug && calculatorSlugSet.has(rawSlug) ? rawSlug as CalculatorSlug : undefined;
  const prefix = language === 'en' ? '/en' : '';
  const routePath = `${prefix}/calculators${slug ? `/${slug}` : ''}/`;

  return { language, routePath, slug };
}

export function hrefFor(path: string): string {
  const base = import.meta.env.BASE_URL;
  const normalizedPath = path.replace(/^\/+/, '');
  return `${base}${normalizedPath}`;
}

export function resolveCalculatorHref(path: string, routePath: string, base: string): string {
  const normalizedPath = path.replace(/^\/+/, '');
  if (base !== './' && base !== '.') return `${base}${normalizedPath}`;

  const depth = routePath.split('/').filter(Boolean).length;
  return `${'../'.repeat(depth)}${normalizedPath}`;
}

export function hrefForCalculatorPage(path: string, routePath: string): string {
  return resolveCalculatorHref(path, routePath, import.meta.env.BASE_URL);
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
