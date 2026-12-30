export type CampaignAttribution = {
  source: string;
  medium: string;
  campaign: string;
};

export type BvOsSessionContext = {
  viewedDemos: string[];
  utm: CampaignAttribution;
};

export type DemoHttpStatuses = Record<string, number>;

const VIEWED_DEMOS_KEY = 'developer-portfolio:viewed-demos';
const UTM_KEY = 'developer-portfolio:utm';
const MAX_VIEWED_DEMOS = 30;
const MAX_TRACKED_NAME_LENGTH = 120;

function cleanText(value: unknown, maxLength = MAX_TRACKED_NAME_LENGTH): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, maxLength);
}

export function normalizeDemoKey(value: string): string {
  return cleanText(value, 160)
    .toLocaleLowerCase('ru-RU')
    .replace(/ё/g, 'е')
    .replace(/[^a-zа-я0-9]+/giu, '-')
    .replace(/^-+|-+$/g, '');
}

export function captureCampaignAttribution(storage: Pick<Storage, 'getItem' | 'setItem'>, search: string): CampaignAttribution {
  const previous = readCampaignAttribution(storage);
  const params = new URLSearchParams(search);
  const next: CampaignAttribution = {
    source: cleanText(params.get('utm_source')) || previous.source,
    medium: cleanText(params.get('utm_medium')) || previous.medium,
    campaign: cleanText(params.get('utm_campaign')) || previous.campaign,
  };
  try {
    storage.setItem(UTM_KEY, JSON.stringify(next));
  } catch {
    // Attribution remains available for this request even when session storage is disabled.
  }
  return next;
}

function readCampaignAttribution(storage: Pick<Storage, 'getItem'>): CampaignAttribution {
  try {
    const stored = JSON.parse(storage.getItem(UTM_KEY) ?? '{}') as Partial<CampaignAttribution>;
    return {
      source: cleanText(stored.source),
      medium: cleanText(stored.medium),
      campaign: cleanText(stored.campaign),
    };
  } catch {
    return { source: '', medium: '', campaign: '' };
  }
}

export function trackViewedDemo(
  storage: Pick<Storage, 'getItem' | 'setItem'>,
  name: string,
): string[] {
  const cleanedName = cleanText(name);
  if (!cleanedName) return readViewedDemos(storage);
  const viewed = readViewedDemos(storage);
  const key = normalizeDemoKey(cleanedName);
  const alreadyTracked = viewed.some((item) => normalizeDemoKey(item) === key);
  if (alreadyTracked) return viewed;
  const next = [...viewed, cleanedName].slice(-MAX_VIEWED_DEMOS);
  try {
    storage.setItem(VIEWED_DEMOS_KEY, JSON.stringify(next));
  } catch {
    // Losing optional journey tracking must never block navigation or a lead.
  }
  return next;
}

function readViewedDemos(storage: Pick<Storage, 'getItem'>): string[] {
  try {
    const value = JSON.parse(storage.getItem(VIEWED_DEMOS_KEY) ?? '[]') as unknown;
    if (!Array.isArray(value)) return [];
    return value
      .filter((item): item is string => typeof item === 'string')
      .map((item) => cleanText(item))
      .filter(Boolean)
      .slice(-MAX_VIEWED_DEMOS);
  } catch {
    return [];
  }
}

export function getBvOsSessionContext(storage: Pick<Storage, 'getItem'>): BvOsSessionContext {
  return {
    viewedDemos: readViewedDemos(storage),
    utm: readCampaignAttribution(storage),
  };
}

export function readDemoHttpStatus(
  statuses: DemoHttpStatuses,
  ...identifiers: string[]
): number | undefined {
  for (const identifier of identifiers) {
    const key = normalizeDemoKey(identifier);
    const match = Object.entries(statuses).find(([candidate]) => normalizeDemoKey(candidate) === key);
    if (match) return match[1];
  }
  return undefined;
}

export function isDemoUnavailable(status: number | undefined): boolean {
  return status !== undefined && status !== 200;
}
