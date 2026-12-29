import { createApiEndpointUrl } from './contact-links';

export type PreferredMessenger = 'max' | 'email' | 'telegram' | 'whatsapp' | 'call';

export type CalculatorLeadData = {
  projectType: string;
  modules: string[];
  materialsOption?: string;
  estimatedPrice: number;
  estimatedDays: number;
};

export type LeadReceipt = {
  leadNumber: string | number;
  estimatedResponseTime: string;
};

export type LeadSubmissionResult = {
  delivery: 'email' | 'crm' | 'logged' | 'accepted';
  receipt?: LeadReceipt;
  crmReceipt?: LeadReceipt;
};

export type LeadConfirmation = LeadReceipt & {
  delivery: LeadSubmissionResult['delivery'];
};

export type LeadSubmission = {
  source: 'contact-form' | 'project-estimator' | 'calculator';
  language?: 'ru' | 'en';
  sourceSection?: string;
  name: string;
  email?: string;
  contact: string;
  preferredMethod: PreferredMessenger;
  message: string;
  privacyConsent: boolean;
  company_site?: string;
  botcheck?: string;
  selectedProjectName?: string;
  calculatorData?: CalculatorLeadData;
};

type Availability = {
  isAvailable: boolean;
  nextWindowText: string;
  freeSlots: number;
};

export class LeadSubmissionError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = 'LeadSubmissionError';
  }
}

export async function submitLead(input: LeadSubmission): Promise<LeadSubmissionResult> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 20000);
  const params = new URLSearchParams(window.location.search);

  try {
    const response = await fetch(
      createApiEndpointUrl(import.meta.env.BASE_URL, window.location.origin, 'send-lead'),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...input,
          email: input.email ?? '',
          company_site: input.company_site ?? '',
          botcheck: input.botcheck ?? '',
          website_url: '',
          pageUrl: `${window.location.origin}${window.location.pathname}`,
          utm: {
            source: params.get('utm_source') ?? '',
            medium: params.get('utm_medium') ?? '',
            campaign: params.get('utm_campaign') ?? '',
          },
        }),
        signal: controller.signal,
      },
    );

    const result = await response.json() as {
      success?: boolean;
      delivery?: LeadSubmissionResult['delivery'];
      receipt?: LeadReceipt;
      crmReceipt?: LeadReceipt;
      message?: string;
    };
    if (!response.ok || result.success !== true) {
      const message = response.status === 429 && typeof result.message === 'string'
        ? result.message
        : 'The lead endpoint did not accept the request.';
      throw new LeadSubmissionError(message, response.status);
    }

    return {
      delivery: result.delivery ?? 'accepted',
      receipt: result.receipt ?? result.crmReceipt,
      crmReceipt: result.crmReceipt,
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function getBvOsAvailability(): Promise<Availability | null> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(
      createApiEndpointUrl(import.meta.env.BASE_URL, window.location.origin, 'bv-os-showcase.php'),
      { headers: { Accept: 'application/json' }, signal: controller.signal, cache: 'no-store' },
    );
    if (!response.ok) throw new Error('Availability is not configured.');
    const payload = await response.json() as { availability?: Partial<Availability> | null } & Partial<Availability>;
    const result = Object.hasOwn(payload, 'availability') ? payload.availability : payload;
    if (!result) return null;
    if (
      typeof result.isAvailable !== 'boolean' ||
      typeof result.nextWindowText !== 'string' ||
      typeof result.freeSlots !== 'number'
    ) {
      throw new Error('Availability response was invalid.');
    }
    return result as Availability;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
