import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  BookOpen,
  Building2,
  Calculator,
  Grid2X2,
  Layers,
  MapPin,
  MessageCircle,
  Search,
  Settings,
  Users,
  Workflow,
} from 'lucide-react';
import './project-cost-estimator.css';
import {
  calculateProjectEstimate,
  PROJECT_ESTIMATE_SELECT_EVENT,
  type ContentSupport,
  type ProjectModule,
  type ProjectType,
} from '../lib/project-cost-estimate';

export type EstimatorLanguage = 'ru' | 'en';

const projectIcons = {
  landing: Layers,
  company: Building2,
  catalog: Grid2X2,
  portal: BookOpen,
  crm: Workflow,
} as const;

const moduleIcons = {
  requests: MessageCircle,
  calculator: Calculator,
  maps: MapPin,
  admin: Settings,
  seo: Search,
  accounts: Users,
} as const;

const copy = {
  ru: {
    title: 'Рассчитайте точную стоимость и срок за 30 секунд',
    intro: 'Без навязанных услуг — видите прозрачную смету сразу.',
    steps: ['Выберите тип проекта', 'Какие функции нужны?', 'Материалы для сайта'],
    projects: {
      landing: ['Лендинг / сайт-визитка', '1 страница, быстрый запуск заявок'],
      company: ['Сайт компании', 'До 5 страниц: услуги, цены, работы, контакты'],
      catalog: ['Каталог товаров или услуг', 'Фильтры, поиск и карточки позиций'],
      portal: ['Портал / база знаний', 'Материалы, разделы и поиск'],
      crm: ['CRM / B2B-система', 'Учёт заявок, роли и база данных'],
    },
    modules: {
      requests: 'Заявки в Telegram, WhatsApp и MAX',
      calculator: 'Калькулятор или квиз для клиентов',
      maps: 'Интерактивная карта Яндекс / 2ГИС',
      admin: 'Админ-панель для цен и фото',
      seo: 'Локальное SEO и Яндекс.Метрика',
      accounts: 'Кабинет, роли или PDF-счета',
    },
    moduleDetails: {
      calculator: '+1 рабочий день',
      maps: 'Без дополнительного срока',
      admin: '+1 рабочий день',
      seo: '+1 рабочий день',
      accounts: '+3 рабочих дня',
    },
    contentTiming: { ready: '0 рабочих дней', help: '+1 рабочий день' },
    included: 'Включено в базу',
    free: 'Бесплатно',
    base: 'Базовая ставка',
    ready: 'У меня есть фото и описание услуг',
    help: 'Нужно написать тексты и подобрать фото с нуля',
    result: 'ИТОГОВАЯ СМЕТА',
    total: 'Итого',
    from: 'от',
    time: 'Ориентировочный срок запуска',
    workingDays: 'рабочих дней',
    studio: 'В веб-студиях Омска:',
    studioNote: 'Экономия за счёт работы напрямую без менеджеров и аренды офиса.',
    studioCaveat: 'Сравнение — условный ориентир по коэффициенту ×2,8, а не проверенный прайс веб-студий.',
    paymentAfter: 'Оплата 0 ₽ до запуска — платите только после проверки готового сайта.',
    paymentStaged: 'Безопасная оплата по договору: 30% после прототипа, 70% после сдачи.',
    telegram: 'Отправить расчёт в Telegram',
    whatsapp: 'Отправить в WhatsApp',
    phoneAction: 'Обсудить по телефону / оставить контакт',
    phoneLabel: 'Ваш телефон для связи',
    phonePlaceholder: '+7 999 123-45-67',
    phoneConsent: 'Согласен на обработку персональных данных по',
    privacyPolicy: 'Политике конфиденциальности',
    phoneServiceChecking: 'Проверяю доступность отправки…',
    phoneUnavailable: 'Отправка заявок по телефону пока не настроена на сервере. Используйте Telegram или WhatsApp.',
    sendPhone: 'Отправить расчёт',
    sending: 'Отправляю…',
    phoneSuccess: 'Расчёт отправлен. Свяжусь с вами по телефону.',
    phoneError: 'Не удалось отправить расчёт в Telegram. Настройте уведомления на сервере или отправьте его через мессенджер.',
    phoneConsentRequired: 'Подтвердите согласие на обработку персональных данных.',
    estimateNote: 'Это расчёт по выбранным параметрам. Объём работ и итоговую цену фиксируем в договоре.',
    messageTitle: 'Здравствуйте! Хочу обсудить расчёт сайта.',
    messageProject: 'Проект',
    messageSelected: 'Выбрано',
    messageTotal: 'Итого',
    messageTimeline: 'Срок',
    messagePayment: 'Условия оплаты',
  },
  en: {
    title: 'Calculate the exact price and timeline in 30 seconds',
    intro: 'No add-ons pushed on you — see a transparent estimate right away.',
    steps: ['Choose a project type', 'Which features do you need?', 'Website materials'],
    projects: {
      landing: ['Landing page / business card', '1 page, quick lead launch'],
      company: ['Company website', 'Up to 5 pages: services, prices, work, contacts'],
      catalog: ['Product or service catalog', 'Filters, search, and item cards'],
      portal: ['Portal / knowledge base', 'Materials, sections, and search'],
      crm: ['CRM / B2B system', 'Lead tracking, roles, and database'],
    },
    modules: {
      requests: 'Requests in Telegram, WhatsApp, and MAX',
      calculator: 'Customer calculator or quiz',
      maps: 'Interactive Yandex / 2GIS map',
      admin: 'Admin panel for prices and photos',
      seo: 'Local SEO and Yandex Metrica',
      accounts: 'Accounts, roles, or PDF invoices',
    },
    moduleDetails: {
      calculator: '+1 business day',
      maps: 'No extra time',
      admin: '+1 business day',
      seo: '+1 business day',
      accounts: '+3 business days',
    },
    contentTiming: { ready: '0 business days', help: '+1 business day' },
    included: 'Included in the base',
    free: 'Free',
    base: 'Base rate',
    ready: 'I have photos and service descriptions',
    help: 'Write the copy and source photos from scratch',
    result: 'PROJECT ESTIMATE',
    total: 'Total',
    from: 'from',
    time: 'Estimated launch time',
    workingDays: 'business days',
    studio: 'Omsk web studio estimate:',
    studioNote: 'Direct work avoids account managers and office overhead.',
    studioCaveat: 'Illustrative comparison using a ×2.8 multiplier, not a verified studio price list.',
    paymentAfter: 'RUB 0 before launch — pay only after reviewing the finished website.',
    paymentStaged: 'Contract payment: 30% after the prototype, 70% at handoff.',
    telegram: 'Send estimate to Telegram',
    whatsapp: 'Send via WhatsApp',
    phoneAction: 'Discuss by phone / leave contact details',
    phoneLabel: 'Your phone number',
    phonePlaceholder: '+7 999 123-45-67',
    phoneConsent: 'I consent to personal data processing under the',
    privacyPolicy: 'Privacy Policy',
    phoneServiceChecking: 'Checking delivery availability…',
    phoneUnavailable: 'Phone inquiries are not configured on the server yet. Use Telegram or WhatsApp instead.',
    sendPhone: 'Send estimate',
    sending: 'Sending…',
    phoneSuccess: 'Estimate sent. I will contact you by phone.',
    phoneError: 'Could not send the estimate to Telegram. Configure server notifications or use a messenger link.',
    phoneConsentRequired: 'Please consent to personal data processing.',
    estimateNote: 'This estimate uses your selections. We will confirm the project scope and final price in the contract.',
    messageTitle: 'Hello! I would like to discuss this website estimate.',
    messageProject: 'Project',
    messageSelected: 'Selected options',
    messageTotal: 'Total',
    messageTimeline: 'Timeline',
    messagePayment: 'Payment terms',
  },
} as const;

const projectIds: ProjectType[] = ['landing', 'company', 'catalog', 'portal', 'crm'];
const moduleIds: ProjectModule[] = ['requests', 'calculator', 'maps', 'admin', 'seo', 'accounts'];
const formatMoney = (amount: number, language: EstimatorLanguage) => new Intl.NumberFormat(
  language === 'ru' ? 'ru-RU' : 'en-US',
  { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 },
).format(amount);

export default function ProjectCostEstimator({ language = 'ru' }: { language?: EstimatorLanguage }) {
  const t = copy[language];
  const [project, setProject] = useState<ProjectType>('landing');
  const [modules, setModules] = useState<ProjectModule[]>(['requests']);
  const [content, setContent] = useState<ContentSupport>('ready');
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const [phoneConsent, setPhoneConsent] = useState(false);
  const [telegramReady, setTelegramReady] = useState(false);
  const [phoneStatusChecked, setPhoneStatusChecked] = useState(false);
  const [phoneStatus, setPhoneStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const estimate = useMemo(() => calculateProjectEstimate({ project, modules, content }), [project, modules, content]);

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 6000);
    const statusUrl = new URL(`${import.meta.env.BASE_URL}api/contact-status.php`, document.baseURI);
    fetch(statusUrl, { signal: controller.signal })
      .then((response) => response.ok ? response.json() as Promise<{ telegramConfigured?: boolean }> : null)
      .then((result) => {
        if (mounted) setTelegramReady(result?.telegramConfigured === true);
      })
      .catch(() => {
        if (mounted) setTelegramReady(false);
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
        if (mounted) setPhoneStatusChecked(true);
      });
    return () => {
      mounted = false;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  useEffect(() => {
    const selectProject = (event: Event) => {
      const detail = (event as CustomEvent<{ project?: ProjectType }>).detail;
      if (!detail?.project || !projectIds.includes(detail.project)) return;
      setProject(detail.project);
      setModules(['requests']);
      setContent('ready');
      setPhoneOpen(false);
      setPhoneStatus('idle');
    };
    window.addEventListener(PROJECT_ESTIMATE_SELECT_EVENT, selectProject);
    return () => window.removeEventListener(PROJECT_ESTIMATE_SELECT_EVENT, selectProject);
  }, []);

  const labelForItem = (id: (typeof estimate.items)[number]['id']) => {
    if (id === 'project') return t.projects[project][0];
    if (id === 'content') return content === 'ready' ? t.ready : t.help;
    return t.modules[id];
  };
  const selectedLines = estimate.items.map((item) => `${labelForItem(item.id)} — ${formatMoney(item.price, language)}`);
  const paymentLabel = estimate.payment === 'after-acceptance' ? t.paymentAfter : t.paymentStaged;
  const timeline = `${estimate.minDays}–${estimate.maxDays} ${t.workingDays}`;
  const message = [
    t.messageTitle,
    `${t.messageProject}: ${t.projects[project][0]}`,
    `${t.messageSelected}:\n${selectedLines.join('\n')}`,
    `${t.messageTotal}: ${t.from} ${formatMoney(estimate.totalPrice, language)}`,
    `${t.messageTimeline}: ${timeline}`,
    `${t.messagePayment}: ${paymentLabel}`,
  ].join('\n\n');
  const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent('https://developer-omsk.ru')}&text=${encodeURIComponent(message)}`;
  const whatsappUrl = `https://wa.me/79955152981?text=${encodeURIComponent(message)}`;
  const toggleModule = (id: ProjectModule) => {
    if (id === 'requests') return;
    setModules((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const submitPhoneRequest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!telegramReady || !phoneConsent || phone.trim().length < 7 || phoneStatus === 'sending') return;
    setPhoneStatus('sending');
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);
    try {
      const apiUrl = new URL(`${import.meta.env.BASE_URL}api/contact.php`, document.baseURI);
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: language === 'ru' ? 'Заявка из калькулятора' : 'Calculator inquiry',
          contact: phone.trim(),
          preferredMethod: 'call',
          message,
          privacyConsent: true,
          botcheck: '',
        }),
        signal: controller.signal,
      });
      const result = await response.json() as { success?: boolean };
      if (!response.ok || result.success !== true) throw new Error('Telegram delivery was not confirmed.');
      setPhoneStatus('success');
    } catch {
      setPhoneStatus('error');
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  return (
    <section className="project-estimator" aria-labelledby="estimator-heading" data-testid="project-estimator">
      <div className="pe-workbench">
        <h2 className="pe-heading" id="estimator-heading">{t.title}</h2>
        <p className="pe-intro">{t.intro}</p>

        <fieldset className="pe-step">
          <legend><span className="pe-step-number">01</span>{t.steps[0]}</legend>
          <div className="pe-options pe-project-options">
            {projectIds.map((id) => {
              const Icon = projectIcons[id];
              const basePrice = calculateProjectEstimate({ project: id, modules: [], content: 'ready' }).basePrice;
              return (
                <label className={`pe-option pe-project-option${project === id ? ' is-selected' : ''}`} key={id}>
                  <input type="radio" name="project-type" value={id} checked={project === id} onChange={() => setProject(id)} data-testid={`input-project-${id}`} />
                  <Icon size={18} aria-hidden="true" />
                  <span>{t.projects[id][0]}<small>{t.projects[id][1]} · {t.from} {formatMoney(basePrice, language)}</small></span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="pe-step">
          <legend><span className="pe-step-number">02</span>{t.steps[1]}</legend>
          <div className="pe-options pe-module-options">
            {moduleIds.map((id) => {
              const Icon = moduleIcons[id];
              const isIncluded = id === 'requests';
              const price = estimate.items.find((item) => item.id === id)?.price ?? 0;
              const detail = id === 'requests'
                ? t.included
                : `${formatMoney(price, language)} · ${t.moduleDetails[id]}`;
              return (
                <label className={`pe-option pe-module-option${modules.includes(id) ? ' is-selected' : ''}${isIncluded ? ' is-included' : ''}`} key={id}>
                  <input
                    type="checkbox"
                    checked={modules.includes(id)}
                    disabled={isIncluded}
                    onChange={() => toggleModule(id)}
                    data-testid={`input-module-${id}`}
                  />
                  <Icon size={17} aria-hidden="true" />
                  <span>{t.modules[id]}<small>{detail}</small></span>
                  {isIncluded && <span className="pe-free-badge">{t.free}</span>}
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="pe-step">
          <legend><span className="pe-step-number">03</span>{t.steps[2]}</legend>
          <div className="pe-options">
            {(['ready', 'help'] as const).map((id) => (
              <label className={`pe-option${content === id ? ' is-selected' : ''}`} key={id}>
                <input type="radio" name="content-support" value={id} checked={content === id} onChange={() => setContent(id)} data-testid={`input-content-${id}`} />
                <span>{t[id]}<small>{formatMoney(id === 'help' ? 3000 : 0, language)} · {t.contentTiming[id]}</small></span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <aside className="pe-result" aria-live="polite" data-testid="estimate-results">
        <p className="pe-result-kicker">{t.result}</p>
        <ul className="pe-line-items" data-testid="estimate-line-items">
          {estimate.items.map((item) => (
            <li key={item.id} data-testid={`estimate-line-${item.id}`}>
              <span>{labelForItem(item.id)}{item.id === 'project' && <small>{t.base}</small>}</span>
              <strong>{item.price === 0 ? formatMoney(0, language) : formatMoney(item.price, language)}</strong>
            </li>
          ))}
        </ul>
        <p className="pe-total-label">{t.total}</p>
        <p className="pe-total" data-testid="estimate-price">{t.from} {formatMoney(estimate.totalPrice, language)}</p>
        <div className="pe-comparison" data-testid="estimate-studio-comparison">
          <span>{t.studio}</span>
          <s>~{formatMoney(estimate.comparisonPrice, language)}</s>
        </div>
        <p className="pe-comparison-note">{t.studioNote}</p>
        <p className="pe-comparison-caveat">{t.studioCaveat}</p>
        <div className="pe-timeline">
          <span>{t.time}</span>
          <strong data-testid="estimate-days">{timeline}</strong>
        </div>
        <p className={`pe-payment-badge ${estimate.payment === 'after-acceptance' ? 'is-after-acceptance' : 'is-staged'}`} data-testid="estimate-payment">
          {paymentLabel}
        </p>
        <p className="pe-disclaimer" data-testid="estimate-disclaimer">{t.estimateNote}</p>
        <div className="pe-actions">
          <a className="pe-share pe-share-primary" href={telegramUrl} target="_blank" rel="noopener noreferrer" data-testid="link-estimate-telegram">{t.telegram}</a>
          <a className="pe-share" href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-testid="link-estimate-whatsapp">{t.whatsapp}</a>
          <button className="pe-share" type="button" aria-expanded={phoneOpen} aria-controls="estimate-phone-form" onClick={() => setPhoneOpen((open) => !open)} data-testid="button-estimate-phone">
            {t.phoneAction}
          </button>
        </div>
        {phoneOpen && (
          <form className="pe-phone-form" id="estimate-phone-form" onSubmit={submitPhoneRequest} data-testid="form-estimate-phone">
            <label htmlFor="estimate-phone">{t.phoneLabel}</label>
            <input
              id="estimate-phone"
              type="tel"
              value={phone}
              required
              minLength={7}
              maxLength={40}
              autoComplete="tel"
              placeholder={t.phonePlaceholder}
              onChange={(event) => { setPhone(event.target.value); setPhoneStatus('idle'); }}
              data-testid="input-estimate-phone"
            />
            <label className="pe-phone-consent">
              <input type="checkbox" required checked={phoneConsent} onChange={(event) => setPhoneConsent(event.target.checked)} data-testid="checkbox-estimate-privacy" />
              <span>{t.phoneConsent} <a href="#contact" onClick={(event) => {
                event.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                window.dispatchEvent(new Event('portfolio:open-privacy-policy'));
              }}>{t.privacyPolicy}</a>.</span>
            </label>
            {!phoneStatusChecked && <p className="pe-phone-status" role="status">{t.phoneServiceChecking}</p>}
            {phoneStatusChecked && !telegramReady && <p className="pe-phone-status is-error" role="status" data-testid="status-estimate-phone-unavailable">{t.phoneUnavailable}</p>}
            <button className="pe-share pe-share-primary" type="submit" disabled={!telegramReady || !phoneConsent || phoneStatus === 'sending'} data-testid="button-send-estimate-phone">
              {phoneStatus === 'sending' ? t.sending : t.sendPhone}
            </button>
            {phoneStatus === 'success' && <p className="pe-phone-status is-success" role="status" data-testid="status-estimate-phone">{t.phoneSuccess}</p>}
            {phoneStatus === 'error' && <p className="pe-phone-status is-error" role="alert" data-testid="status-estimate-phone">{t.phoneError}</p>}
          </form>
        )}
      </aside>
    </section>
  );
}
