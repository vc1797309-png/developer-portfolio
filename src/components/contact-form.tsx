import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useForm } from 'react-hook-form';
import { ArrowUpRight, LoaderCircle, X } from 'lucide-react';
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
import { portfolioCopy, type Language } from '@/lib/portfolio-copy';
import { AntiSpamField } from '@/components/anti-spam-field';
import { LeadConfirmationDialog } from '@/components/lead-confirmation-dialog';
import { LeadSubmissionError, submitLead, type CalculatorLeadData, type LeadConfirmation } from '@/lib/lead-client';
import { useAntiSpam } from '@/lib/use-anti-spam';
import { LeadFallbackActions } from '@/components/lead-fallback-actions';

type ContactValues = {
  name: string;
  contact: string;
  preferredMethod: 'max' | 'email' | 'telegram' | 'whatsapp' | 'call';
  message: string;
  botcheck: string;
  privacyConsent: boolean;
};

type ContactContext = {
  contextLabel: string;
  selectedProjectName?: string;
  sourceSection?: string;
  calculatorData?: CalculatorLeadData;
};

export default function ContactForm({ language }: { language: Language }) {
  const copy = portfolioCopy[language].contact.form;
  const policyCopy = portfolioCopy[language].contact.privacyPolicy;
  const antiSpam = useAntiSpam(language);
  const [submissionState, setSubmissionState] = useState<'idle' | 'sending' | 'success' | 'logged' | 'error'>('idle');
  const [submissionErrorMessage, setSubmissionErrorMessage] = useState('');
  const [privacyPolicyOpen, setPrivacyPolicyOpen] = useState(false);
  const [leadReceipt, setLeadReceipt] = useState<LeadConfirmation | null>(null);
  const [contactContext, setContactContext] = useState<ContactContext | null>(null);
  const submissionLock = useRef(false);
  const form = useForm<ContactValues>({
    defaultValues: { name: '', contact: '', preferredMethod: 'max', message: '', botcheck: '', privacyConsent: false },
    mode: 'onChange',
    reValidateMode: 'onChange',
  });
  const { setValue } = form;
  const privacyConsent = form.watch('privacyConsent');

  useEffect(() => {
    const url = new URL(window.location.href);
    const request = url.searchParams.get('calculator_request')?.trim();
    const contextLabel = url.searchParams.get('calculator_context')?.trim();
    const projectName = url.searchParams.get('calculator_project')?.trim();
    const rawCalculatorData = url.searchParams.get('calculator_data');
    let calculatorData: CalculatorLeadData | undefined;
    if (rawCalculatorData) {
      try {
        const parsed = JSON.parse(rawCalculatorData) as Partial<CalculatorLeadData>;
        if (
          typeof parsed.projectType === 'string' &&
          Array.isArray(parsed.modules) &&
          parsed.modules.every((item) => typeof item === 'string') &&
          typeof parsed.estimatedPrice === 'number' &&
          typeof parsed.estimatedDays === 'number'
        ) {
          calculatorData = parsed as CalculatorLeadData;
        }
      } catch {
        calculatorData = undefined;
      }
    }
    if (request) {
      setValue('message', request.slice(0, 500), { shouldDirty: true, shouldTouch: true });
      setContactContext({
        contextLabel: contextLabel || (language === 'ru' ? 'Смета калькулятора' : 'Calculator estimate'),
        selectedProjectName: projectName || undefined,
        sourceSection: 'Калькулятор',
        calculatorData,
      });
      url.searchParams.delete('calculator_request');
      url.searchParams.delete('calculator_context');
      url.searchParams.delete('calculator_project');
      url.searchParams.delete('calculator_data');
      window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
    }
  }, [language, setValue]);

  useEffect(() => {
    const prefillContactForm = (event: Event) => {
      const detail = (event as CustomEvent<{
        message?: string;
        contextLabel?: string;
        selectedProjectName?: string;
        sourceSection?: string;
        calculatorData?: CalculatorLeadData;
      }>).detail;
      const message = detail?.message?.trim();
      if (!message) return;
      setValue('message', message.slice(0, 500), { shouldDirty: true, shouldTouch: true, shouldValidate: true });
      setContactContext(detail.contextLabel ? {
        contextLabel: detail.contextLabel,
        selectedProjectName: detail.selectedProjectName,
        sourceSection: detail.sourceSection,
        calculatorData: detail.calculatorData,
      } : null);
      window.setTimeout(() => document.querySelector<HTMLTextAreaElement>('[data-testid="input-contact-message"]')?.focus(), 350);
    };
    window.addEventListener('developer-portfolio:contact-prefill', prefillContactForm);
    return () => window.removeEventListener('developer-portfolio:contact-prefill', prefillContactForm);
  }, [setValue]);

  useEffect(() => {
    const openPrivacyPolicy = () => setPrivacyPolicyOpen(true);
    window.addEventListener('portfolio:open-privacy-policy', openPrivacyPolicy);
    return () => window.removeEventListener('portfolio:open-privacy-policy', openPrivacyPolicy);
  }, []);

  const submitRequest = async (values: ContactValues) => {
    if (!values.privacyConsent || submissionLock.current) return;
    if (values.botcheck.trim()) {
      form.reset();
      setSubmissionState('success');
      antiSpam.startCooldown();
      return;
    }
    setSubmissionErrorMessage('');
    const antiSpamCheck = antiSpam.checkBeforeSubmit();
    if (!antiSpamCheck.allowed) {
      if (antiSpamCheck.reason === 'honeypot') {
        form.reset();
        setSubmissionState('success');
        antiSpam.startCooldown();
        return;
      }
      setSubmissionErrorMessage(antiSpam.getBlockMessage(antiSpamCheck.reason));
      setSubmissionState('error');
      return;
    }

    submissionLock.current = true;
    setLeadReceipt(null);
    setSubmissionState('sending');

    try {
      const messageWithContact = [
        values.message.trim(),
        '',
        `${copy.contactLabel}: ${values.contact.trim()}`,
        `${copy.preferredContactLabel}: ${copy.preferredContactOptions[values.preferredMethod]}`,
      ].join('\n');
      const emailAddress = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.contact.trim())
        ? values.contact.trim()
        : undefined;
      const result = await submitLead({
        source: 'contact-form',
        language,
        sourceSection: contactContext?.sourceSection ?? 'Форма обратной связи',
        name: values.name.trim(),
        email: emailAddress,
        contact: values.contact.trim(),
        preferredMethod: values.preferredMethod,
        message: messageWithContact,
        company_site: antiSpam.getHoneypotValue(),
        botcheck: values.botcheck,
        privacyConsent: values.privacyConsent,
        selectedProjectName: contactContext?.selectedProjectName,
        calculatorData: contactContext?.calculatorData,
      });
      form.reset();
      setContactContext(null);
      setLeadReceipt(result.receipt ? {
        ...result.receipt,
        delivery: result.delivery,
        crmFallback: result.crmFallback,
        fallbackMessage: messageWithContact,
      } : null);
      setSubmissionState(result.delivery === 'logged' ? 'logged' : 'success');
      antiSpam.startCooldown();
    } catch (error) {
      if (error instanceof LeadSubmissionError && error.status === 429) {
        setSubmissionErrorMessage(error.message);
      }
      setSubmissionState('error');
    } finally {
      submissionLock.current = false;
    }
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (antiSpam.getHoneypotValue() || form.getValues('botcheck').trim()) {
      event.preventDefault();
      form.reset();
      setLeadReceipt(null);
      setSubmissionState('success');
      antiSpam.startCooldown();
      return;
    }
    void form.handleSubmit(submitRequest)(event);
  };

  return (
    <>
      <Form {...form}>
        <form
          className="contact-form ym-hide-content"
          id="contact-form"
          method="POST"
          {...antiSpam.formInteractionProps}
          onSubmit={handleFormSubmit}
          noValidate
          data-testid="form-contact"
        >
        <AntiSpamField inputRef={antiSpam.honeypotRef} testId="honeypot-contact" />
        {contactContext && (
          <div className="contact-context-chip" role="status" data-testid="status-contact-context">
            <span>{contactContext.contextLabel}</span>
            <button
              type="button"
              onClick={() => setContactContext(null)}
              aria-label={language === 'ru' ? 'Сбросить выбранный контекст' : 'Clear selected context'}
              data-testid="button-clear-contact-context"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>
        )}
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
          name="contact"
          rules={{
            required: copy.contactRequired,
            maxLength: { value: 120, message: copy.contactTooLong },
            validate: (value) => {
              const trimmed = value.trim();
              if (trimmed.length < 3) return copy.contactTooShort;
              if (form.getValues('preferredMethod') === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(trimmed)) {
                return copy.emailContactRequired;
              }
              return true;
            },
          }}
          render={({ field }) => (
            <FormItem className="contact-field">
              <FormLabel>{copy.contactLabel}</FormLabel>
              <FormControl>
                <input
                  {...field}
                  className="ym-hide-content ym-disable-keys"
                  required
                  type="text"
                  maxLength={120}
                  autoComplete="tel"
                  placeholder={copy.contactPlaceholder}
                  data-testid="input-contact-method"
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
          name="preferredMethod"
          rules={{ required: true }}
          render={({ field }) => (
            <FormItem className="contact-field">
              <FormLabel>{copy.preferredContactLabel}</FormLabel>
              <FormControl>
                <select
                  {...field}
                  className="ym-hide-content ym-disable-keys"
                  data-testid="select-preferred-contact"
                  onChange={(event) => {
                    field.onChange(event);
                    void form.trigger('contact');
                    setSubmissionState('idle');
                  }}
                >
                  <option value="max">{copy.preferredContactOptions.max}</option>
                  <option value="email">{copy.preferredContactOptions.email}</option>
                  <option value="telegram">{copy.preferredContactOptions.telegram}</option>
                  <option value="whatsapp">{copy.preferredContactOptions.whatsapp}</option>
                  <option value="call">{copy.preferredContactOptions.call}</option>
                </select>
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
        <p className="contact-form-response-note" data-testid="text-contact-response-note">
          {copy.responseNote}
        </p>
        <button
          type="submit"
          className="button button-primary contact-submit"
          disabled={!privacyConsent || submissionState === 'sending' || form.formState.isSubmitting || antiSpam.cooldownSeconds > 0}
          aria-busy={submissionState === 'sending'}
          data-testid="button-contact-submit"
        >
          {submissionState === 'sending' ? <><LoaderCircle size={15} className="contact-submit-spinner" aria-hidden="true" />{copy.sending}</> : copy.submit}
          {submissionState !== 'sending' && <ArrowUpRight size={15} />}
        </button>
        {antiSpam.cooldownSeconds > 0 && (
          <p className="anti-spam-cooldown" role="status" data-testid="status-contact-cooldown">
            {antiSpam.cooldownMessage}
          </p>
        )}
        {submissionState === 'success' && !leadReceipt && (
          <p className="contact-form-status is-success" role="status" data-testid="status-contact-form">
            {copy.success}
          </p>
        )}
        {submissionState === 'logged' && !leadReceipt && (
          <p className="contact-form-status is-success" role="status" data-testid="status-contact-form">
            {copy.logged}
          </p>
        )}
        {submissionState === 'error' && (
          <div className="contact-form-error" role="alert" data-testid="status-contact-form">
            <p className="contact-form-status is-error">{submissionErrorMessage || copy.error}</p>
            <LeadFallbackActions
              language={language}
              message={[
                language === 'ru' ? 'Здравствуйте! Не удалось отправить заявку с сайта.' : 'Hello! I could not submit the website form.',
                `${copy.nameLabel}: ${form.getValues('name')}`,
                `${copy.contactLabel}: ${form.getValues('contact')}`,
                form.getValues('message'),
              ].join('\n')}
              testIdPrefix="link-contact-error"
            />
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
          <p className="privacy-policy-disclaimer">{policyCopy.disclaimer}</p>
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
      {leadReceipt && (
        <LeadConfirmationDialog
          language={language}
          leadNumber={leadReceipt.leadNumber}
          estimatedResponseTime={leadReceipt.estimatedResponseTime}
          delivery={leadReceipt.delivery}
          crmFallback={leadReceipt.crmFallback}
          fallbackMessage={leadReceipt.fallbackMessage}
          open={Boolean(leadReceipt)}
          onOpenChange={(open) => { if (!open) setLeadReceipt(null); }}
        />
      )}
    </>
  );
}
