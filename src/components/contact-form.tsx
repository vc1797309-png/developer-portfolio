import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { ArrowUpRight } from 'lucide-react';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { MAX_URL, TELEGRAM_URL } from '@/lib/contact-links';
import { portfolioCopy, type Language } from '@/lib/portfolio-copy';

export const WEB3FORMS_ACCESS_KEY: string = '2a6fe2e1-257e-45ae-8760-174176e0ccca';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

type ContactValues = {
  name: string;
  email: string;
  message: string;
  botcheck: string;
  privacyConsent: boolean;
};

export default function ContactForm({ language }: { language: Language }) {
  const copy = portfolioCopy[language].contact.form;
  const policyCopy = portfolioCopy[language].contact.privacyPolicy;
  const whatsappUrl = `https://wa.me/79955152981?text=${encodeURIComponent(language === 'ru' ? 'Здравствуйте! Хочу обсудить сайт.' : 'Hello! I’d like to discuss a website.')}`;
  const [submissionState, setSubmissionState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [privacyPolicyOpen, setPrivacyPolicyOpen] = useState(false);
  const submissionLock = useRef(false);
  const form = useForm<ContactValues>({
    defaultValues: { name: '', email: '', message: '', botcheck: '', privacyConsent: false },
  });
  const privacyConsent = form.watch('privacyConsent');

  const submitRequest = async (values: ContactValues) => {
    if (!values.privacyConsent || values.botcheck.trim() || submissionLock.current) return;

    submissionLock.current = true;
    setSubmissionState('sending');

    try {
      if (!WEB3FORMS_ACCESS_KEY.trim()) {
        throw new Error('Web3Forms access key is missing.');
      }

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY.trim(),
          subject: language === 'ru' ? 'Заявка с сайта-портфолио' : 'Portfolio website inquiry',
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          botcheck: values.botcheck,
          privacy_consent: copy.consentAccepted,
          privacy_consent_text: `${copy.consentLead} ${copy.privacyPolicyLink}.`,
        }),
      });

      if (!response.ok) {
        throw new Error(`Web3Forms returned ${response.status}.`);
      }

      const result = (await response.json()) as { success?: boolean };
      if (!result.success) throw new Error('Web3Forms did not confirm the request.');

      form.reset();
      setSubmissionState('success');
    } catch {
      setSubmissionState('error');
    } finally {
      submissionLock.current = false;
    }
  };

  return (
    <>
      <Form {...form}>
        <form
          className="contact-form ym-hide-content"
          method="POST"
          onSubmit={form.handleSubmit(submitRequest)}
          noValidate
          data-testid="form-contact"
        >
        <input
          type="text"
          {...form.register('botcheck')}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ display: 'none' }}
        />
        <FormField
          control={form.control}
          name="name"
          rules={{
            required: copy.nameRequired,
            maxLength: { value: 80, message: copy.nameTooLong },
            validate: (value) => value.trim().length >= 2 || copy.nameTooShort,
          }}
          render={({ field }) => (
            <FormItem className="contact-field">
              <FormLabel>{copy.nameLabel}</FormLabel>
              <FormControl>
                <input
                  {...field}
                  className="ym-hide-content ym-disable-keys"
                  required
                  maxLength={80}
                  autoComplete="name"
                  placeholder={copy.namePlaceholder}
                  data-testid="input-contact-name"
                  onChange={(event) => {
                    field.onChange(event);
                    setSubmissionState('idle');
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          rules={{
            required: copy.emailRequired,
            maxLength: { value: 254, message: copy.emailTooLong },
            validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) || copy.emailInvalid,
          }}
          render={({ field }) => (
            <FormItem className="contact-field">
              <FormLabel>{copy.emailLabel}</FormLabel>
              <FormControl>
                <input
                  {...field}
                  className="ym-hide-content ym-disable-keys"
                  required
                  type="email"
                  maxLength={254}
                  autoComplete="email"
                  placeholder={copy.emailPlaceholder}
                  data-testid="input-contact-email"
                  onChange={(event) => {
                    field.onChange(event);
                    setSubmissionState('idle');
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          rules={{
            required: copy.messageRequired,
            maxLength: { value: 500, message: copy.messageTooLong },
            validate: (value) => value.trim().length >= 10 || copy.messageTooShort,
          }}
          render={({ field }) => (
            <FormItem className="contact-field contact-message-field">
              <FormLabel>{copy.messageLabel}</FormLabel>
              <FormControl>
                <textarea
                  {...field}
                  className="ym-hide-content ym-disable-keys"
                  required
                  maxLength={500}
                  rows={4}
                  placeholder={copy.messagePlaceholder}
                  data-testid="input-contact-message"
                  onChange={(event) => {
                    field.onChange(event);
                    setSubmissionState('idle');
                  }}
                />
              </FormControl>
              <FormDescription>{copy.privacy}</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="privacyConsent"
          rules={{ validate: (value) => value || copy.consentRequired }}
          render={({ field }) => (
            <FormItem className="contact-consent">
              <div className="contact-consent-row">
                <FormControl>
                  <input
                    id="contact-privacy-consent"
                    type="checkbox"
                    name={field.name}
                    ref={field.ref}
                    checked={Boolean(field.value)}
                    onBlur={field.onBlur}
                    onChange={(event) => {
                      field.onChange(event.target.checked);
                      setSubmissionState('idle');
                    }}
                    aria-label={`${copy.consentLead} ${copy.privacyPolicyLink}`}
                    required
                    data-testid="checkbox-privacy-consent"
                  />
                </FormControl>
                <div className="contact-consent-copy">
                  <FormLabel htmlFor="contact-privacy-consent" className="contact-consent-label">
                    {copy.consentLead}
                  </FormLabel>{' '}
                  <button
                    className="privacy-policy-link"
                    type="button"
                    onClick={() => setPrivacyPolicyOpen(true)}
                    data-testid="button-open-privacy-policy"
                  >
                    {copy.privacyPolicyLink}
                  </button>.
                </div>
              </div>
              <p className="contact-consent-hint">{copy.consentHint}</p>
              <FormMessage />
            </FormItem>
          )}
        />
        <p className="contact-form-response-note">{copy.responseNote}</p>
        <button
          type="submit"
          className="button button-primary contact-submit"
          disabled={!privacyConsent || submissionState === 'sending' || form.formState.isSubmitting}
          data-testid="button-contact-submit"
        >
          {submissionState === 'sending' ? copy.sending : copy.submit}
          {submissionState !== 'sending' && <ArrowUpRight size={15} />}
        </button>
        {submissionState === 'success' && (
          <p className="contact-form-status is-success" role="status" data-testid="status-contact-form">
            {copy.success}
          </p>
        )}
        {submissionState === 'error' && (
          <div className="contact-form-error" role="alert" data-testid="status-contact-form">
            <p className="contact-form-status is-error">{copy.error}</p>
            <div className="contact-form-error-actions">
              <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                {copy.errorWhatsapp} <ArrowUpRight size={14} />
              </a>
              {TELEGRAM_URL.trim() ? (
                <a className="button button-secondary" href={TELEGRAM_URL.trim()} target="_blank" rel="noopener noreferrer">
                  {copy.errorTelegram} <ArrowUpRight size={14} />
                </a>
              ) : (
                <button className="button button-secondary" type="button" disabled title={portfolioCopy[language].contact.telegramUnavailable}>
                  {copy.errorTelegram} <ArrowUpRight size={14} />
                </button>
              )}
              <a className="button button-secondary" href={MAX_URL} target="_blank" rel="noopener noreferrer">
                {copy.errorMax} <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        )}
        </form>
      </Form>
      <Dialog open={privacyPolicyOpen} onOpenChange={setPrivacyPolicyOpen}>
        <DialogContent
          className="privacy-policy-dialog"
          closeLabel={policyCopy.close}
          data-testid="dialog-privacy-policy"
        >
          <DialogHeader className="privacy-policy-header">
            <DialogTitle className="privacy-policy-title">{policyCopy.title}</DialogTitle>
            <DialogDescription className="privacy-policy-intro">{policyCopy.intro}</DialogDescription>
          </DialogHeader>
          <div className="privacy-policy-sections">
            {policyCopy.sections.map((section) => (
              <section key={section.title}>
                <h3>{section.title}</h3>
                <p>{section.body}</p>
              </section>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
