export type BvOsMessenger = 'telegram' | 'max' | 'whatsapp' | 'phone';

export type BvOsCalculatorData = {
  projectType: string;
  modules: string[];
  materialsOption: string;
  estimatedPrice: number;
  estimatedDays: number;
};

export type BvOsLeadInput = {
  clientName: string;
  contact: string;
  preferredMessenger: BvOsMessenger;
  message: string;
  sourceSection: string;
  selectedProjectName?: string;
  calculatorData?: BvOsCalculatorData;
};

export type BvOsLeadReceipt = {
  leadNumber: string | number;
  estimatedResponseTime: string;
};

export type BvOsAvailability = {
  isAvailable: boolean;
  nextWindowText: string;
  freeSlots: number;
};

function endpoint(path: string): URL {
  const configuredApiBaseUrl = import.meta.env.VITE_BV_OS_API_URL?.trim();
  const apiBaseUrl = configuredApiBaseUrl || `${import.meta.env.BASE_URL}api`;
  return new URL(`${apiBaseUrl.replace(/\/+$/, '')}/${path}`, window.location.origin);
}

export async function submitBvOsLead(input: BvOsLeadInput): Promise<BvOsLeadReceipt> {
  const search = new URLSearchParams(window.location.search);
  const response = await fetch(endpoint('bv-os-lead.php'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      clientName: input.clientName.trim(),
      contact: input.contact.trim(),
      preferredMessenger: input.preferredMessenger,
      message: input.message.trim(),
      sourceSection: input.sourceSection,
      selectedProjectName: input.selectedProjectName ?? '',
      calculatorData: input.calculatorData ?? null,
      utm: {
        utm_source: search.get('utm_source') ?? '',
        utm_medium: search.get('utm_medium') ?? '',
        utm_campaign: search.get('utm_campaign') ?? '',
      },
      pageUrl: window.location.href,
      website_url: '',
    }),
    signal: AbortSignal.timeout(15000),
  });

  let result: { ok?: boolean; leadNumber?: string | number; estimatedResponseTime?: string };
  try {
    result = await response.json() as typeof result;
  } catch {
    throw new Error('CRM did not confirm the lead.');
  }
  if (
    !response.ok ||
    result.ok !== true ||
    (typeof result.leadNumber !== 'string' && typeof result.leadNumber !== 'number') ||
    String(result.leadNumber).trim() === '' ||
    typeof result.estimatedResponseTime !== 'string' ||
    result.estimatedResponseTime.trim() === ''
  ) {
    throw new Error('CRM did not confirm the lead.');
  }

  return {
    leadNumber: result.leadNumber,
    estimatedResponseTime: result.estimatedResponseTime,
  };
}

export async function getBvOsAvailability(signal?: AbortSignal): Promise<BvOsAvailability> {
  const response = await fetch(endpoint('bv-os-showcase.php'), {
    headers: { Accept: 'application/json' },
    cache: 'no-store',
    signal: signal ?? AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error('Availability request failed.');

  let result: { availability?: Partial<BvOsAvailability> };
  try {
    result = await response.json() as typeof result;
  } catch {
    throw new Error('Availability response is invalid.');
  }
  const availability = result.availability;
  if (
    typeof availability?.isAvailable !== 'boolean' ||
    typeof availability.nextWindowText !== 'string' ||
    typeof availability.freeSlots !== 'number' ||
    !Number.isFinite(availability.freeSlots)
  ) {
    throw new Error('Availability response is invalid.');
  }

  return {
    isAvailable: availability.isAvailable,
    nextWindowText: availability.nextWindowText,
    freeSlots: availability.freeSlots,
  };
}
