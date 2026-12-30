import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import MaxDraftLink from '@/components/max-draft-link';
import { createEmailDraftUrl } from '@/lib/contact-links';
import { LeadFallbackActions } from '@/components/lead-fallback-actions';

export function LeadConfirmationDialog({
  language,
  leadNumber,
  estimatedResponseTime,
  delivery,
  crmFallback = false,
  fallbackMessage,
  open,
  onOpenChange,
}: {
  language: 'ru' | 'en';
  leadNumber: string | number;
  estimatedResponseTime: string;
  delivery: 'email' | 'crm' | 'logged' | 'accepted';
  crmFallback?: boolean;
  fallbackMessage?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const ru = language === 'ru';
  const notConfirmed = delivery === 'logged';
  const referenceMessage = ru
    ? `Здравствуйте! Проверьте, пожалуйста, заявку ${leadNumber}.`
    : `Hello! Please check request ${leadNumber}.`;
  const title = notConfirmed
    ? ru ? 'Подтвердите получение заявки' : 'Confirm request delivery'
    : ru ? 'Заявка принята' : 'Request received';
  const description = crmFallback
    ? ru
      ? delivery === 'email'
        ? 'Заявка отправлена на рабочую почту, но CRM временно недоступна. Если нужно, продублируйте её через любой канал ниже.'
        : 'CRM временно недоступна, поэтому сохранение заявки в ней не подтверждено. Продублируйте обращение через любой канал ниже.'
      : delivery === 'email'
        ? 'Your request reached the work inbox, but the CRM is temporarily unavailable. You can also resend it through one of the channels below.'
        : 'The CRM is temporarily unavailable, so request registration was not confirmed. Resend it through one of the channels below.'
    : notConfirmed
    ? ru
      ? `Сайт принял форму, но не подтвердил доставку на рабочую почту. Для надёжности продублируйте обращение в MAX или Email. Ожидаемый срок ответа: ${estimatedResponseTime}.`
      : `The site accepted the form but could not confirm delivery to the work inbox. Please resend it through MAX or email. Estimated reply time: ${estimatedResponseTime}.`
    : delivery === 'email'
      ? ru
        ? `Заявка отправлена на рабочую почту. Свяжусь с вами ${estimatedResponseTime}.`
        : `Your request was sent to the work inbox. I will contact you ${estimatedResponseTime}.`
      : delivery === 'crm'
        ? ru
          ? `Заявка зарегистрирована в системе. Свяжусь с вами ${estimatedResponseTime}.`
          : `Your request was recorded in the system. I will contact you ${estimatedResponseTime}.`
        : ru
          ? `Форма приняла заявку. Свяжусь с вами ${estimatedResponseTime}.`
          : `The form accepted your request. I will contact you ${estimatedResponseTime}.`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="lead-confirmation-dialog" data-testid="dialog-lead-confirmation">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <p className="lead-confirmation-number">
          {ru ? 'Номер заявки' : 'Request number'} <strong>#{leadNumber}</strong>
        </p>
        {crmFallback && (
          <LeadFallbackActions
            language={language}
            message={fallbackMessage || referenceMessage}
            testIdPrefix="link-crm-fallback"
          />
        )}
        {notConfirmed && !crmFallback && (
          <div className="lead-confirmation-actions">
            <MaxDraftLink
              className="button button-primary"
              message={referenceMessage}
              language={language}
              testId="link-lead-confirmation-max"
            >
              {ru ? 'Продублировать в MAX' : 'Resend through MAX'}
            </MaxDraftLink>
            <a
              className="button button-secondary"
              href={createEmailDraftUrl(
                ru ? `Повторная отправка заявки ${leadNumber}` : `Resending request ${leadNumber}`,
                referenceMessage,
              )}
              data-testid="link-lead-confirmation-email"
            >
              {ru ? 'Продублировать по Email' : 'Resend by email'}
            </a>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
