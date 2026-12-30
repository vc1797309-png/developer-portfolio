import { createApiEndpointUrl } from './contact-links.ts';

export const LAST_LEAD_STATUS_CODE_KEY = 'developer-portfolio:last-lead-status-code';

export type LeadProgressStage = 'accepted' | 'review' | 'proposal_ready';

export type LeadStatusResult = {
  code: string;
  stage: LeadProgressStage | null;
};

export type LeadStatusErrorKind = 'invalid' | 'not-found' | 'rate-limited' | 'unavailable';

export class LeadStatusError extends Error {
  readonly kind: LeadStatusErrorKind;

  constructor(kind: LeadStatusErrorKind) {
    super(kind);
    this.name = 'LeadStatusError';
    this.kind = kind;
  }
}

type StorageReader = Pick<Storage, 'getItem' | 'setItem'>;
type FetchLike = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

export function normalizeLeadStatusCode(value: string | number | null | undefined): string | null {
  const code = String(value ?? '').trim().replace(/^#+/, '').toUpperCase();
  return /^OMSK-[A-Z0-9][A-Z0-9-]{3,31}$/.test(code) ? code : null;
}

export function saveLeadStatusCode(
  value: string | number | null | undefined,
  storage: Pick<Storage, 'setItem'>,
): string | null {
  const code = normalizeLeadStatusCode(value);
  if (!code) return null;
  try {
    storage.setItem(LAST_LEAD_STATUS_CODE_KEY, code);
    return code;
  } catch {
    return null;
  }
}

export function loadLeadStatusCode(storage: Pick<Storage, 'getItem'>): string | null {
  try {
    return normalizeLeadStatusCode(storage.getItem(LAST_LEAD_STATUS_CODE_KEY));
  } catch {
    return null;
  }
}

export function normalizeLeadProgressStage(value: unknown): LeadProgressStage | null {
  const raw = typeof value === 'string' || typeof value === 'number' ? String(value) : '';
  const status = raw.trim().toLowerCase().replace(/[\s-]+/g, '_');
  if ([
    '1', 'accepted', 'received', 'new', 'created', 'registered', 'pending',
    'заявка_принята', 'принята', 'принято',
  ].includes(status)) return 'accepted';
  if ([
    '2', 'review', 'in_review', 'under_review', 'analysis', 'in_progress', 'processing',
    'инженерный_разбор', 'разбор', 'идёт_разбор', 'идет_разбор', 'в_работе',
  ].includes(status)) return 'review';
  if ([
    '3', 'proposal_ready', 'quote_ready', 'commercial_offer_ready', 'prototype_ready',
    'ready', 'completed', 'done', 'кп_готово', 'кп_и_прототип_готовы',
    'предложение_готово', 'прототип_готов',
  ].includes(status)) return 'proposal_ready';
  return null;
}

function extractStatus(payload: Record<string, unknown>): unknown {
  const data = payload.data && typeof payload.data === 'object'
    ? payload.data as Record<string, unknown>
    : null;
  const lead = payload.lead && typeof payload.lead === 'object'
    ? payload.lead as Record<string, unknown>
    : null;
  const nestedDataLead = data?.lead && typeof data.lead === 'object'
    ? data.lead as Record<string, unknown>
    : null;
  const candidate = payload.status ?? payload.stage ?? lead?.status ?? data?.status ?? nestedDataLead?.status;
  if (candidate && typeof candidate === 'object') {
    const statusObject = candidate as Record<string, unknown>;
    return statusObject.code ?? statusObject.key ?? statusObject.slug ?? statusObject.value ?? statusObject.name;
  }
  return candidate;
}

export async function lookupLeadStatus(
  rawCode: string,
  basePath: string,
  origin: string,
  fetcher: FetchLike = fetch,
): Promise<LeadStatusResult> {
  const code = normalizeLeadStatusCode(rawCode);
  if (!code) throw new LeadStatusError('invalid');
  const url = createApiEndpointUrl(basePath, origin, `lead-status/${encodeURIComponent(code)}`);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetcher(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
      cache: 'no-store',
    });
    if (response.status === 404) throw new LeadStatusError('not-found');
    if (response.status === 429) throw new LeadStatusError('rate-limited');
    if (!response.ok) throw new LeadStatusError('unavailable');

    let payload: Record<string, unknown>;
    try {
      payload = await response.json() as Record<string, unknown>;
    } catch {
      throw new LeadStatusError('unavailable');
    }
    if (payload.success === false) {
      const error = String(payload.error ?? '').toLowerCase();
      throw new LeadStatusError(error.includes('not_found') ? 'not-found' : 'unavailable');
    }
    return { code, stage: normalizeLeadProgressStage(extractStatus(payload)) };
  } catch (error) {
    if (error instanceof LeadStatusError) throw error;
    throw new LeadStatusError('unavailable');
  } finally {
    clearTimeout(timeoutId);
  }
}
