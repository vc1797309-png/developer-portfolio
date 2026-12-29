import type { ReactNode } from 'react';
import { toast } from 'sonner';
import { copyMessageToClipboard } from '@/lib/contact-links';
import DynamicContactLink from '@/components/dynamic-contact-link';

type MaxDraftLinkProps = {
  message: string;
  language: 'ru' | 'en';
  className: string;
  children: ReactNode;
  testId?: string;
};

export default function MaxDraftLink({ message, language, className, children, testId }: MaxDraftLinkProps) {
  const handleClick = () => {
    void copyMessageToClipboard(message).then((copied) => {
      if (copied) {
        toast.success(language === 'ru' ? 'Текст скопирован. Вставьте его в открывшийся чат MAX.' : 'Message copied. Paste it into the MAX chat.');
      } else {
        toast.error(language === 'ru' ? 'Не удалось скопировать текст. Скопируйте его вручную после открытия MAX.' : 'Could not copy the message. Copy it manually after opening MAX.');
      }
    });
  };

  return (
    <DynamicContactLink
      className={className}
      channel="max"
      onClick={handleClick}
      testId={testId}
    >
      {children}
    </DynamicContactLink>
  );
}
