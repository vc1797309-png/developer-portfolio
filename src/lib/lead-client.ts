import { createApiEndpointUrl } from './contact-links';
import { getBvOsSessionContext } from './bv-os-tracking';
import { saveLeadStatusCode } from './lead-status';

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
  crmFallback?: boolean;
};

export type LeadConfirmation = LeadReceipt & {
  delivery: LeadSubmissionResult['delivery'];
  crmFallback?: boolean;
  fallbackMessage?: string;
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
  viewedDemos?: string[];
};

export type Availability = {
  isAvailable: boolean;
  nextWindowText: string;
  freeSlots: number;
  projectStatuses: Record<string, number>;
  configured: boolean;
  apiOk: boolean;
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
  let sessionContext = { viewedDemos: [] as string[], utm: { source: '', medium: '', campaign: '' } };
  try {
    sessionContext = getBvOsSessionContext(window.sessionStorage);
  } catch {
    // Optional attribution storage must never prevent a lead submission.
  }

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
          website_url: input.company_site ?? input.botcheck ?? '',
          viewedDemos: input.viewedDemos ?? sessionContext.viewedDemos,
          pageUrl: `${window.location.origin}${window.location.pathname}`,
          utm: sessionContext.utm,
        }),
        signal: controller.signal,
      },
    );

    const result = await response.json() as {
      success?: boolean;
      delivery?: LeadSubmissionResult['delivery'];
      receipt?: LeadReceipt;
      crmReceipt?: LeadReceipt;
      crmFallback?: boolean;
      message?: string;
    };
    if (!response.ok || result.success !== true) {
      const message = response.status === 429 && typeof result.message === 'string'
        ? result.message
        : 'The lead endpoint did not accept the request.';
      throw new LeadSubmissionError(message, response.status);
    }

    const submissionResult = {
      delivery: result.delivery ?? 'accepted',
      receipt: result.crmReceipt ?? result.receipt,
      crmReceipt: result.crmReceipt,
      crmFallback: result.crmFallback === true,
    };
    if (result.crmReceipt) {
      try {
        saveLeadStatusCode(result.crmReceipt.leadNumber, window.localStorage);
      } catch {
        // Local status tracking is optional and cannot block a successful submission.
      }
    }
    return submissionResult;
  } catch (error) {
    if (
      !(error instanceof LeadSubmissionError) ||
      ![400, 415, 422, 429].includes(error.status)
    ) {
      void reportBvOsTelemetry({
        event: 'lead_submission_failed',
        endpoint: '/api/send-lead',
        error: error instanceof LeadSubmissionError ? `http_${error.status}` : 'network_or_timeout',
      });
    }
    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function reportBvOsTelemetry(input: {
  event: string;
  endpoint: string;
  error?: string;
  status?: number;
}): Promise<void> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 2500);
  try {
    await fetch(
      createApiEndpointUrl(import.meta.env.BASE_URL, window.location.origin, 'telemetry/report'),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...input,
          pageUrl: `${window.location.origin}${window.location.pathname}`,
        }),
        signal: controller.signal,
        keepalive: true,
      },
    );
  } catch {
    // Telemetry is best effort and must never alter the lead flow.
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function getBvOsAvailability(): Promise<Availability | null> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 3000);
  try {
    const response = await fetch(
      createApiEndpointUrl(import.meta.env.BASE_URL, window.location.origin, 'bv-os-showcase.php'),
      { headers: { Accept: 'application/json' }, signal: controller.signal, cache: 'no-store' },
    );
    if (!response.ok) throw new Error('Availability is not configured.');
    const payload = await response.json() as {
      availability?: Partial<Availability> | null;
      projectStatuses?: Record<string, number>;
      configured?: boolean;
      apiOk?: boolean;
    } & Partial<Availability>;
    const result = Object.hasOwn(payload, 'availability') ? payload.availability : payload;
    if (!result) {
      return {
        isAvailable: true,
        nextWindowText: '',
        freeSlots: 2,
        projectStatuses: payload.projectStatuses ?? {},
        configured: payload.configured === true,
        apiOk: payload.apiOk !== false,
      };
    }
    if (
      typeof result.isAvailable !== 'boolean' ||
      typeof result.nextWindowText !== 'string' ||
      typeof result.freeSlots !== 'number'
    ) {
      throw new Error('Availability response was invalid.');
    }
    return {
      isAvailable: result.isAvailable,
      nextWindowText: result.nextWindowText,
      freeSlots: result.freeSlots,
      projectStatuses: payload.projectStatuses ?? {},
      configured: payload.configured === true,
      apiOk: payload.apiOk !== false,
    };
  } catch (error) {
    void reportBvOsTelemetry({
      event: 'showcase_api_failed',
      endpoint: '/api/bv-os-showcase',
      error: error instanceof DOMException && error.name === 'AbortError' ? 'timeout' : 'network_or_invalid_response',
    });
    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
