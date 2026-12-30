import { ArrowUpRight } from 'lucide-react';
import { createEmailDraftUrl, TELEGRAM_ENABLED } from '@/lib/contact-links';
import { portfolioCopy } from '@/lib/portfolio-copy';
import DynamicContactLink from '@/components/dynamic-contact-link';
import MaxDraftLink from '@/components/max-draft-link';

export function LeadFallbackActions({
  language,
  message,
  testIdPrefix,
}: {
  language: 'ru' | 'en';
  message: string;
  testIdPrefix: string;
}) {
  const ru = language === 'ru';
  const subject = ru ? 'Заявка с developer-omsk.ru' : 'Inquiry from developer-omsk.ru';
  return (
    <div className="lead-fallback-actions" data-testid={`${testIdPrefix}-fallback-actions`}>
      <MaxDraftLink
        className="button button-secondary"
        message={message}
        language={language}
        testId={`${testIdPrefix}-max`}
      >
        {ru ? 'Отправить в MAX' : 'Send through MAX'} <ArrowUpRight size={14} aria-hidden="true" />
      </MaxDraftLink>
      {TELEGRAM_ENABLED ? (
        <DynamicContactLink
          className="button button-secondary"
          channel="telegram-share"
          message={message}
          testId={`${testIdPrefix}-telegram`}
        >
          {ru ? 'Отправить в Telegram' : 'Send through Telegram'} <ArrowUpRight size={14} aria-hidden="true" />
        </DynamicContactLink>
      ) : (
        <button
          className="button button-secondary"
          type="button"
          disabled
          title={portfolioCopy[language].contact.telegramUnavailable}
          data-testid={`${testIdPrefix}-telegram`}
        >
          {ru ? 'Отправить в Telegram' : 'Send through Telegram'} <ArrowUpRight size={14} aria-hidden="true" />
        </button>
      )}
      <DynamicContactLink
        className="button button-secondary"
        channel="whatsapp"
        message={message}
        testId={`${testIdPrefix}-whatsapp`}
      >
        {ru ? 'Отправить в WhatsApp' : 'Send through WhatsApp'} <ArrowUpRight size={14} aria-hidden="true" />
      </DynamicContactLink>
      <a
        className="button button-secondary"
        href={createEmailDraftUrl(subject, message)}
        data-testid={`${testIdPrefix}-email`}
      >
        {ru ? 'Отправить на Email' : 'Send by email'} <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </div>
  );
}
