import type { RefObject } from 'react';

export function AntiSpamField({
  inputRef,
  testId,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
  testId: string;
}) {
  return (
    <div className="anti-spam-trap" aria-hidden="true">
      <label htmlFor={testId}>Company website</label>
      <input
        ref={inputRef}
        id={testId}
        type="text"
        name="company_site"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        data-testid={testId}
      />
    </div>
  );
}
