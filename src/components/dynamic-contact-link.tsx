import type { MouseEvent, ReactNode } from 'react';
import { createContactUrl, type ContactChannel } from '@/lib/contact-links';

type DynamicContactLinkProps = {
  channel: ContactChannel;
  children: ReactNode;
  className?: string;
  message?: string;
  onClick?: () => void;
  ariaLabel?: string;
  testId?: string;
};

export default function DynamicContactLink({
  channel,
  children,
  className,
  message,
  onClick,
  ariaLabel,
  testId,
}: DynamicContactLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onClick?.();
    const url = createContactUrl(channel, { message });
    if (channel === 'phone') {
      window.location.assign(url);
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <a
      className={className}
      href={`#contact-${channel}`}
      onClick={handleClick}
      aria-label={ariaLabel}
      data-testid={testId}
    >
      {children}
    </a>
  );
}
