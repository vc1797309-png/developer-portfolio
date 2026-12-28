// Add your public Telegram profile link here, for example: https://t.me/your_username
export const TELEGRAM_URL: string = 'https://t.me/Vladislav_web_dev';
export const MAX_URL: string = 'https://max.ru/se1000009996_biz';
export const EMAIL_ADDRESS = 'tsf@chvladisl.ru';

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
