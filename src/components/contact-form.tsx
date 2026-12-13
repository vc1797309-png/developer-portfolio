import { useState } from 'react';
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
import { portfolioCopy, type Language } from '@/lib/portfolio-copy';

type ContactValues = {
  name: string;
  email: string;
  message: string;
};

export default function ContactForm({ language }: { language: Language }) {
  const copy = portfolioCopy[language].contact.form;
  const [submissionState, setSubmissionState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const form = useForm<ContactValues>({
    defaultValues: { name: '', email: '', message: '' },
  });

  const submitRequest = async (values: ContactValues) => {
    setSubmissionState('sending');
    const body = new URLSearchParams({
      'form-name': 'portfolio-contact',
      subject: language === 'ru' ? 'Заявка с сайта-портфолио' : 'Portfolio website inquiry',
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
      'bot-field': '',
    });

    try {
      const response = await fetch(`${import.meta.env.BASE_URL}__forms.html`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: body.toString(),
      });

      if (!response.ok) {
        throw new Error(`Netlify Forms вернул ${response.status}.`);
      }

      form.reset();
      setSubmissionState('success');
    } catch {
      setSubmissionState('error');
    }
  };

  return (
    <>
      <Form {...form}>
        <form
          className="contact-form ym-hide-content"
          name="portfolio-contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={form.handleSubmit(submitRequest)}
          noValidate
          data-testid="form-contact"
        >
        <input type="hidden" name="form-name" value="portfolio-contact" />
        <input type="hidden" name="subject" value={language === 'ru' ? 'Заявка с сайта-портфолио' : 'Portfolio website inquiry'} />
        <div className="contact-honeypot" aria-hidden="true">
          <label>
            {copy.honeypot}
            <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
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
        <button
          type="submit"
          className="button button-primary contact-submit"
          disabled={form.formState.isSubmitting}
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
          <p className="contact-form-status is-error" role="alert" data-testid="status-contact-form">
            {copy.error}
          </p>
        )}
        </form>
      </Form>
      <p className="contact-form-response-note">{copy.responseNote}</p>
    </>
  );
}
