export type ContactChannel = 'max' | 'telegram' | 'telegram-share' | 'whatsapp' | 'phone';
export type ContactUrlOptions = { message?: string };

const TELEGRAM_HANDLE = ['Vladislav', 'web', 'dev'].join('_');
const MAX_PROFILE = ['se1000009996', 'biz'].join('_');
const PHONE_DIGITS = ['7', '995', '515', '2981'].join('');
const PHONE_INTERNATIONAL = `+${PHONE_DIGITS}`;
export const TELEGRAM_ENABLED = TELEGRAM_HANDLE.length > 0;
export const EMAIL_ADDRESS = 'tsf@chvladisl.ru';

export function createContactUrl(channel: ContactChannel, { message = '' }: ContactUrlOptions = {}): string {
  if (channel === 'max') return `https://max.ru/${MAX_PROFILE}`;
  if (channel === 'telegram') return `https://t.me/${TELEGRAM_HANDLE}`;
  if (channel === 'telegram-share') {
    const params = new URLSearchParams({ url: 'https://developer-omsk.ru', text: message });
    return `https://t.me/share/url?${params.toString()}`;
  }
  if (channel === 'whatsapp') {
    const query = message ? `?text=${encodeURIComponent(message)}` : '';
    return `https://wa.me/${PHONE_DIGITS}${query}`;
  }
  return `tel:${PHONE_INTERNATIONAL}`;
}

export function createEmailDraftUrl(subject: string, message: string): string {
  return `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

export function createLeadEndpointUrl(basePath: string, origin: string): string {
  return createApiEndpointUrl(basePath, origin, 'send-lead');
}

export function createApiEndpointUrl(basePath: string, origin: string, endpoint: string): string {
  const safeEndpoint = endpoint.replace(/^\/+|\/+$/g, '');
  const apiPath = basePath.startsWith('/') ? `${basePath}api/${safeEndpoint}` : `/api/${safeEndpoint}`;
  return new URL(apiPath, origin).toString();
}

export async function copyMessageToClipboard(message: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(message);
      return true;
    }
  } catch {
    // Try the older clipboard API below for browsers without Clipboard permission.
  }

  const textarea = document.createElement('textarea');
  textarea.value = message;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand('copy');
  textarea.remove();
  return copied;
}
