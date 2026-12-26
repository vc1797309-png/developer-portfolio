import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export function LeadConfirmationDialog({
  language,
  leadNumber,
  estimatedResponseTime,
  open,
  onOpenChange,
}: {
  language: 'ru' | 'en';
  leadNumber: string | number;
  estimatedResponseTime: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const ru = language === 'ru';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="lead-confirmation-dialog" data-testid="dialog-lead-confirmation">
        <DialogHeader>
          <DialogTitle>{ru ? 'Заявка принята' : 'Request received'}</DialogTitle>
          <DialogDescription>
            {ru
              ? `Заявка принята в работу. Свяжусь с вами ${estimatedResponseTime}`
              : `Your request is being reviewed. I will contact you ${estimatedResponseTime}`}
          </DialogDescription>
        </DialogHeader>
        <p className="lead-confirmation-number">
          {ru ? 'Номер заявки' : 'Request number'} <strong>#{leadNumber}</strong>
        </p>
      </DialogContent>
    </Dialog>
  );
}
