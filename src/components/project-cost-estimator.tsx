import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Building2,
  Bell,
  CalendarDays,
  Calculator,
  Check,
  Copy,
  CreditCard,
  Database,
  LoaderCircle,
  FileText,
  Grid2X2,
  Languages,
  Layers,
  MapPin,
  MessageCircle,
  Search,
  Server,
  Settings,
  ShoppingCart,
  Smartphone,
  Users,
  Workflow,
} from 'lucide-react';
import './project-cost-estimator.css';
import {
  calculateProjectEstimate,
  getProjectModuleStatus,
  getProjectModuleEstimate,
  isProjectModuleNotApplicable,
  isProjectModuleIncluded,
  projectModuleIds,
  projectModules,
  PROJECT_ESTIMATE_SELECT_EVENT,
  type ContentSupport,
  type ProjectModule,
  type ProjectType,
} from '../lib/project-cost-estimate';
import { createEmailDraftUrl, TELEGRAM_ENABLED } from '../lib/contact-links';
import { LeadSubmissionError, submitLead, type LeadConfirmation } from '../lib/lead-client';
import { useAntiSpam } from '../lib/use-anti-spam';
import DynamicContactLink from './dynamic-contact-link';
import { AntiSpamField } from './anti-spam-field';
import { LeadConfirmationDialog } from './lead-confirmation-dialog';
import MaxDraftLink from './max-draft-link';
import { LeadFallbackActions } from './lead-fallback-actions';

export type EstimatorLanguage = 'ru' | 'en';
export const PROJECT_ESTIMATE_STATE_EVENT = 'developer-portfolio:estimate-state';

const projectIcons = {
  landing: Layers,
  company: Building2,
  catalog: Grid2X2,
  crm: Workflow,
  erp: Workflow,
} as const;

const moduleIcons = {
  requests: MessageCircle,
  calculator: Calculator,
  maps: MapPin,
  cart: ShoppingCart,
  booking: CalendarDays,
  admin: Settings,
  seo: Search,
  search: Search,
  documents: FileText,
  accounts: Users,
  notifications: Bell,
  pwa: Smartphone,
  launch: Server,
  bilingual: Languages,
  crmIntegration: Workflow,
  ymlFeed: FileText,
  deliveryMap: MapPin,
  onlinePayments: CreditCard,
  accountingSync: Database,
} as const;

const copy = {
  ru: {
    title: 'Рассчитайте точную стоимость и срок за 30 секунд',
    intro: 'Без навязанных услуг — видите прозрачную смету сразу.',
    steps: ['Выберите тип проекта', 'Какие функции нужны?', 'Материалы для сайта'],
    projects: {
      landing: ['Лендинг / сайт-визитка', '1 страница, быстрый запуск заявок'],
      company: ['Сайт компании', 'До 5 страниц: услуги, цены, работы, контакты'],
      catalog: ['Каталог товаров / услуг', 'Фильтры, поиск и админ-панель'],
      crm: ['Базовая CRM / Учёт заявок', 'Клиенты, статусы сделок, роли и Telegram-бот'],
      erp: ['Отраслевая B2B-система / ERP', 'Сметы, склад, счета по ИНН, роли и кабинеты'],
    },
    modules: {
      requests: 'Заявки в мессенджеры, Email + защита от спама',
      maps: 'Интерактивная карта Яндекс / 2ГИС',
      calculator: 'Калькулятор сметы или квиз для клиентов',
      cart: 'Корзина с отправкой заказа в Telegram / MAX',
      booking: 'Онлайн-запись на визит или замер со слотами',
      admin: 'Визуальная админ-панель: редактирование цен и фото без кода',
      seo: 'Локальное SEO под Омск или ваш город РФ, Яндекс.Метрика и цели',
      search: 'Умный поиск, фильтры по тегам и словарь',
      documents: 'Реквизиты по ИНН (DaData), PDF-счета и коммерческие предложения',
      accounts: 'Личный кабинет или трекер статуса заказа',
      notifications: 'Telegram-бот уведомлений и смены статусов',
      pwa: 'Режим мобильного приложения (PWA + офлайн-доступ)',
      launch: 'Запуск под ключ: домен, сервер в РФ, SSL и документы 152-ФЗ',
      bilingual: 'Двуязычная версия сайта (RU / EN) с переключателем',
      crmIntegration: 'Интеграция форм с Битрикс24, amoCRM или YCLIENTS',
      ymlFeed: 'Автовыгрузка каталога на Авито, Яндекс и 2ГИС (YML-фид)',
      deliveryMap: 'Расчёт доставки и карта ПВЗ (СДЭК, Яндекс Доставка)',
      onlinePayments: 'Приём онлайн-оплаты (ЮKassa, Т-Банк, СБП)',
      accountingSync: 'Обмен заказами и остатками с 1С / МойСклад (API / CommerceML)',
    },
    moduleFilterLabel: 'Категории модулей',
    moduleFilters: {
      all: 'Все опции',
      conversion: 'Заявки и конверсия',
      automation: 'Автоматизация и B2B',
      infrastructure: 'SEO и инфраструктура',
    },
    included: 'Включено в тариф',
    notApplicable: 'Не требуется для этого типа',
    noExtraDays: 'без дополнительного срока',
    includedGroup: 'Включённые базовые модули',
    paidGroup: 'Выбранные платные доработки',
    contentGroup: 'Материалы для сайта',
    emptyPaidGroup: 'Платные модули не выбраны.',
    contentTiming: { ready: '0 рабочих дней', help: '+1 рабочий день' },
    base: 'Базовая ставка',
    ready: 'У меня есть фото и описание услуг',
    help: 'Нужно написать тексты и подобрать фото с нуля',
    result: 'ПРЕДВАРИТЕЛЬНАЯ СПЕЦИФИКАЦИЯ ПРОЕКТА',
    total: 'Итого',
    from: 'от',
    time: 'Ориентировочный срок запуска',
    workingDays: 'рабочих дней',
    paymentAfter: 'Предоплата 0 ₽ — оплата только после проверки готового сайта на тестовом домене.',
    paymentStaged: 'Поэтапная оплата по договору: 30% после утверждения прототипа, 70% после сдачи и проверки.',
    max: 'Отправить расчёт в MAX',
    email: 'Отправить расчёт на Email',
    copySpecification: 'Скопировать спецификацию проекта',
    specificationCopied: 'Спецификация скопирована',
    specificationCopyError: 'Не удалось скопировать. Выделите текст сметы вручную.',
    whatsapp: 'Отправить в WhatsApp',
    phoneAction: 'Оставить номер для ответа',
    clientNameLabel: 'Как к вам обращаться?',
    clientNamePlaceholder: 'Ваше имя',
    clientNameError: 'Укажите имя не короче двух символов.',
    phoneLabel: 'Ваш телефон для связи',
    phonePlaceholder: '+7 999 123-45-67',
    phoneFieldError: 'Укажите номер телефона не короче семи символов.',
    phoneConsent: 'Согласен на обработку персональных данных по',
    privacyPolicy: 'Политике конфиденциальности',
    sendPhone: 'Отправить расчёт',
    sending: 'Отправляю…',
    phoneSuccess: 'Заявка принята. Свяжусь с вами по указанному номеру.',
    phoneLogged: 'Не удалось подтвердить доставку расчёта. Продублируйте обращение в MAX или по Email.',
    phoneError: 'Не удалось отправить расчёт. Напишите мне в MAX или на Email.',
    phoneConsentRequired: 'Подтвердите согласие на обработку персональных данных.',
    estimateNote: 'Это расчёт по выбранным параметрам. Объём работ и итоговую цену фиксируем в договоре.',
    messageTitle: 'Здравствуйте! Хочу обсудить расчёт сайта.',
    messageProject: 'Проект',
    messageSelected: 'Выбрано',
    messageIncluded: 'Включено в тариф',
    messageAddons: 'Платные доработки',
    messageContent: 'Материалы',
    messageNoAddons: 'Платные доработки не выбраны',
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
      crm: ['Basic CRM / Lead tracking', 'Customers, deal statuses, roles, and Telegram bot'],
      erp: ['Industry B2B system / ERP', 'Estimates, inventory, tax-ID invoices, roles, and accounts'],
    },
    modules: {
      requests: 'Messenger and email requests with spam protection',
      maps: 'Interactive Yandex / 2GIS map',
      calculator: 'Quote calculator or customer quiz',
      cart: 'Shopping cart with Telegram / MAX order sharing',
      booking: 'Appointment or site-measure booking with time slots',
      admin: 'Visual admin panel: edit prices and photos without code',
      seo: 'Local SEO for Omsk or your city in Russia, Yandex Metrica, and goals',
      search: 'Smart search, tag filters, and glossary',
      documents: 'Tax ID lookup (DaData), PDF invoices, and offers',
      accounts: 'Customer account or order status tracker',
      notifications: 'Telegram bot for updates and status changes',
      pwa: 'Mobile app mode (PWA with offline access)',
      launch: 'Turnkey launch: domain, Russian server, SSL, and 152-FZ documents',
      bilingual: 'Russian and English website with a language switch',
      crmIntegration: 'Connect forms with Bitrix24, amoCRM, or YCLIENTS',
      ymlFeed: 'Publish a product catalog to Avito, Yandex, and 2GIS (YML feed)',
      deliveryMap: 'Delivery calculation and pickup-point map (CDEK, Yandex Delivery)',
      onlinePayments: 'Online payments (YooKassa, T-Bank, SBP)',
      accountingSync: 'Sync orders and stock with 1C / MoySklad (API / CommerceML)',
    },
    moduleFilterLabel: 'Module categories',
    moduleFilters: {
      all: 'All options',
      conversion: 'Requests and conversion',
      automation: 'Automation and B2B',
      infrastructure: 'SEO and infrastructure',
    },
    included: 'Included in this package',
    notApplicable: 'Not needed for this project type',
    noExtraDays: 'no extra time',
    includedGroup: 'Included base modules',
    paidGroup: 'Selected paid add-ons',
    contentGroup: 'Website materials',
    emptyPaidGroup: 'No paid modules selected.',
    contentTiming: { ready: '0 business days', help: '+1 business day' },
    base: 'Base rate',
    ready: 'I have photos and service descriptions',
    help: 'Write the copy and source photos from scratch',
    result: 'PRELIMINARY PROJECT SPECIFICATION',
    total: 'Total',
    from: 'from',
    time: 'Estimated launch time',
    workingDays: 'business days',
    paymentAfter: 'No prepayment — pay only after reviewing the finished website on a test domain.',
    paymentStaged: 'Contract installments: 30% after prototype approval, 70% after handoff and review.',
    max: 'Send estimate to MAX',
    email: 'Send estimate by email',
    copySpecification: 'Copy project specification',
    specificationCopied: 'Specification copied',
    specificationCopyError: 'Could not copy. Select and copy the estimate manually.',
    whatsapp: 'Send via WhatsApp',
    phoneAction: 'Leave a phone number',
    clientNameLabel: 'What should I call you?',
    clientNamePlaceholder: 'Your name',
    clientNameError: 'Enter a name with at least two characters.',
    phoneLabel: 'Your phone number',
    phonePlaceholder: '+7 999 123-45-67',
    phoneFieldError: 'Enter a phone number with at least seven characters.',
    phoneConsent: 'I consent to personal data processing under the',
    privacyPolicy: 'Privacy Policy',
    sendPhone: 'Send estimate',
    sending: 'Sending…',
    phoneSuccess: 'Request received. I will contact you at the number provided.',
    phoneLogged: 'Estimate delivery could not be confirmed. Please resend it through MAX or email.',
    phoneError: 'Could not send the estimate. Contact me on MAX or email.',
    phoneConsentRequired: 'Please consent to personal data processing.',
    estimateNote: 'This estimate uses your selections. We will confirm the project scope and final price in the contract.',
    messageTitle: 'Hello! I would like to discuss this website estimate.',
    messageProject: 'Project',
    messageSelected: 'Selected options',
    messageIncluded: 'Included in the package',
    messageAddons: 'Paid add-ons',
    messageContent: 'Website materials',
    messageNoAddons: 'No paid add-ons selected',
    messageTotal: 'Total',
    messageTimeline: 'Timeline',
    messagePayment: 'Payment terms',
  },
} as const;

const projectIds: ProjectType[] = ['landing', 'company', 'catalog', 'crm', 'erp'];
const moduleTabs = ['all', 'conversion', 'automation', 'infrastructure'] as const;
type ModuleTab = (typeof moduleTabs)[number];
const formatMoney = (amount: number, language: EstimatorLanguage) => new Intl.NumberFormat(
  language === 'ru' ? 'ru-RU' : 'en-US',
  { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 },
).format(amount);
const formatModuleDays = (days: number, language: EstimatorLanguage) => {
  if (language === 'ru') return `+${days} ${days === 1 ? 'рабочий день' : 'рабочих дня'}`;
  return `+${days} ${days === 1 ? 'business day' : 'business days'}`;
};

export default function ProjectCostEstimator({
  language = 'ru',
  initialProject = 'landing',
}: {
  language?: EstimatorLanguage;
  initialProject?: ProjectType;
}) {
  const t = copy[language];
  const antiSpam = useAntiSpam(language);
  const [project, setProject] = useState<ProjectType>(initialProject);
  const [modules, setModules] = useState<ProjectModule[]>([]);
  const [hasUserSelection, setHasUserSelection] = useState(false);
  const [activeModuleTab, setActiveModuleTab] = useState<ModuleTab>('all');
  const [content, setContent] = useState<ContentSupport>('ready');
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneConsent, setPhoneConsent] = useState(false);
  const [phoneStatus, setPhoneStatus] = useState<'idle' | 'sending' | 'success' | 'logged' | 'error'>('idle');
  const [phoneStatusMessage, setPhoneStatusMessage] = useState('');
  const [phoneAttempted, setPhoneAttempted] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState({ name: false, phone: false, consent: false });
  const [leadReceipt, setLeadReceipt] = useState<LeadConfirmation | null>(null);
  const [specificationCopyStatus, setSpecificationCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const estimate = useMemo(() => calculateProjectEstimate({ project, modules, content }), [project, modules, content]);

  useEffect(() => {
    setSpecificationCopyStatus('idle');
  }, [project, modules, content]);

  useEffect(() => {
    const selectProject = (event: Event) => {
      const detail = (event as CustomEvent<{ project?: ProjectType; content?: ContentSupport }>).detail;
      if (!detail?.project || !projectIds.includes(detail.project)) return;
      setHasUserSelection(true);
      setProject(detail.project);
      setModules([]);
      setContent(detail.content === 'help' ? 'help' : 'ready');
      setPhoneOpen(false);
      setClientName('');
      setPhoneStatus('idle');
      setPhoneStatusMessage('');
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
  const includedItems = estimate.items.filter((item) => item.id === 'project'
    || (item.id !== 'content' && isProjectModuleIncluded(project, item.id)));
  const paidItems = estimate.items.filter((item) => item.id === 'content'
    ? item.price > 0
    : item.id !== 'project' && !isProjectModuleIncluded(project, item.id));
  const readyContentItem = estimate.items.find((item) => item.id === 'content' && item.price === 0);
  const includedLines = includedItems.map((item) => `${labelForItem(item.id)} — ${formatMoney(item.price, language)}`);
  const paidLines = paidItems.map((item) => `${labelForItem(item.id)} — ${formatMoney(item.price, language)}${item.days ? ` · ${formatModuleDays(item.days, language)}` : ''}`);
  const paymentLabel = estimate.payment === 'after-acceptance' ? t.paymentAfter : t.paymentStaged;
  const timeline = `${estimate.minDays}–${estimate.maxDays} ${t.workingDays}`;
  const message = [
    t.messageTitle,
    `${t.messageProject}: ${t.projects[project][0]} — ${formatMoney(estimate.basePrice, language)}`,
    `${t.messageSelected}:\n${t.messageIncluded}:\n${includedLines.join('\n')}\n\n${t.messageAddons}:\n${paidLines.length ? paidLines.join('\n') : t.messageNoAddons}\n\n${t.messageContent}: ${readyContentItem ? `${labelForItem('content')} — ${formatMoney(0, language)}` : labelForItem('content')}`,
    `${t.messageTotal}: ${t.from} ${formatMoney(estimate.totalPrice, language)}`,
    `${t.messageTimeline}: ${timeline}`,
    `${t.messagePayment}: ${paymentLabel}`,
  ].join('\n\n');
  useEffect(() => {
    window.dispatchEvent(new CustomEvent(PROJECT_ESTIMATE_STATE_EVENT, {
      detail: {
        project,
        content,
        totalPrice: estimate.totalPrice,
        minDays: estimate.minDays,
        maxDays: estimate.maxDays,
        message,
        hasUserSelection,
      },
    }));
  }, [project, modules, content, estimate.totalPrice, estimate.minDays, estimate.maxDays, message, hasUserSelection]);
  const emailUrl = createEmailDraftUrl(
    language === 'ru' ? 'Расчёт проекта с developer-omsk.ru' : 'Project estimate from developer-omsk.ru',
    message,
  );
  const clientNameError = (phoneAttempted || phoneTouched.name) && clientName.trim().length < 2
    ? t.clientNameError
    : '';
  const phoneFieldError = (phoneAttempted || phoneTouched.phone) && phone.trim().length < 7
    ? t.phoneFieldError
    : '';
  const phoneConsentError = (phoneAttempted || phoneTouched.consent) && !phoneConsent
    ? t.phoneConsentRequired
    : '';
  const copySpecification = async () => {
    let copied = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(message);
        copied = true;
      } catch {
        copied = false;
      }
    }
    if (!copied) {
      const field = document.createElement('textarea');
      field.value = message;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      } finally {
        field.remove();
      }
    }
    if (copied) {
      setSpecificationCopyStatus('copied');
    } else {
      setSpecificationCopyStatus('error');
    }
  };
  const toggleModule = (id: ProjectModule) => {
    if (getProjectModuleStatus(project, id) !== 'optional') return;
    setHasUserSelection(true);
    setModules((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };
  const selectProjectType = (nextProject: ProjectType) => {
    if (nextProject !== project) setHasUserSelection(true);
    setProject(nextProject);
    setModules((current) => current.filter((moduleId) => !isProjectModuleNotApplicable(nextProject, moduleId)));
  };
  const visibleModuleIds = activeModuleTab === 'all'
    ? projectModuleIds
    : projectModuleIds.filter((moduleId) => projectModules[moduleId].category === activeModuleTab);

  const submitPhoneRequest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPhoneAttempted(true);
    setPhoneTouched({ name: true, phone: true, consent: true });
    if (antiSpam.getHoneypotValue()) {
      setPhoneStatus('success');
      antiSpam.startCooldown();
      return;
    }
    if (!phoneConsent || clientName.trim().length < 2 || phone.trim().length < 7 || phoneStatus === 'sending') return;
    const antiSpamCheck = antiSpam.checkBeforeSubmit();
    if (!antiSpamCheck.allowed) {
      if (antiSpamCheck.reason === 'honeypot') {
        setPhoneStatus('success');
        antiSpam.startCooldown();
        return;
      }
      setPhoneStatusMessage(antiSpam.getBlockMessage(antiSpamCheck.reason));
      setPhoneStatus('error');
      return;
    }
    setPhoneStatus('sending');
    setPhoneStatusMessage('');
    try {
      setLeadReceipt(null);
      const result = await submitLead({
        source: 'project-estimator',
        language,
        sourceSection: 'Калькулятор сметы',
        name: clientName.trim(),
        contact: phone.trim(),
        preferredMethod: 'call',
        message,
        privacyConsent: true,
        company_site: antiSpam.getHoneypotValue(),
        calculatorData: {
          projectType: project,
          modules: selectedLines,
          materialsOption: content === 'ready' ? 'Материалы и тексты готовы' : 'Нужна помощь с материалами',
          estimatedPrice: estimate.totalPrice,
          estimatedDays: estimate.minDays,
        },
      });
      setLeadReceipt(result.receipt ? {
        ...result.receipt,
        delivery: result.delivery,
        crmFallback: result.crmFallback,
        fallbackMessage: [
          message,
          `Имя: ${clientName.trim()}`,
          `Контакт: ${phone.trim()}`,
        ].join('\n'),
      } : null);
      setPhoneStatus(result.delivery === 'logged' ? 'logged' : 'success');
      antiSpam.startCooldown();
    } catch (error) {
      if (error instanceof LeadSubmissionError && error.status === 429) {
        setPhoneStatusMessage(error.message);
      } else {
        setPhoneStatusMessage('');
      }
      setPhoneStatus('error');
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
                  <input type="radio" name="project-type" value={id} checked={project === id} onChange={() => selectProjectType(id)} data-testid={`input-project-${id}`} />
                  <Icon size={18} aria-hidden="true" />
                  <span>{t.projects[id][0]}<small>{t.projects[id][1]} · {t.from} {formatMoney(basePrice, language)}</small></span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="pe-step">
          <legend><span className="pe-step-number">02</span>{t.steps[1]}</legend>
          <div className="pe-module-tabs" role="group" aria-label={t.moduleFilterLabel} data-testid="module-filter-tabs">
            {moduleTabs.map((tab) => (
              <button
                key={tab}
                className="pe-module-tab"
                type="button"
                aria-pressed={activeModuleTab === tab}
                onClick={() => setActiveModuleTab(tab)}
                data-testid={`button-module-filter-${tab}`}
              >
                {t.moduleFilters[tab]}
              </button>
            ))}
          </div>
          <div className="pe-options pe-module-options">
            {visibleModuleIds.map((id) => {
              const Icon = moduleIcons[id];
              const status = getProjectModuleStatus(project, id);
              const isIncludedInBase = status === 'included';
              const isNotApplicable = status === 'not-applicable';
              const checked = isIncludedInBase || (!isNotApplicable && modules.includes(id));
              const moduleEstimate = getProjectModuleEstimate(project, id);
              const detail = status === 'optional'
                ? `${formatMoney(moduleEstimate.price, language)} · ${moduleEstimate.days ? formatModuleDays(moduleEstimate.days, language) : t.noExtraDays}`
                : '';
              return (
                <label className={`pe-option pe-module-option${checked ? ' is-selected' : ''}${isIncludedInBase ? ' is-included' : ''}${isNotApplicable ? ' is-unavailable' : ''}`} key={id}>
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={status !== 'optional'}
                    onChange={() => toggleModule(id)}
                    data-testid={`input-module-${id}`}
                  />
                  <Icon size={17} aria-hidden="true" />
                  <span>{t.modules[id]}{detail && <small>{detail}</small>}</span>
                  {isIncludedInBase && <span className="pe-free-badge">{t.included}</span>}
                  {isNotApplicable && <span className="pe-disabled-badge">{t.notApplicable}</span>}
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
                <input type="radio" name="content-support" value={id} checked={content === id} onChange={() => { if (id !== content) setHasUserSelection(true); setContent(id); }} data-testid={`input-content-${id}`} />
                <span>{t[id]}<small>{formatMoney(id === 'help' ? 3500 : 0, language)} · {t.contentTiming[id]}</small></span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <aside className="pe-result" aria-live="polite" data-testid="estimate-results">
        <p className="pe-result-kicker">{t.result}</p>
        <ul className="pe-line-items" data-testid="estimate-line-items">
          <li className="pe-line-group-title">{t.includedGroup}</li>
          {includedItems.map((item) => (
            <li key={item.id} data-testid={`estimate-line-${item.id}`}>
              <span>{labelForItem(item.id)}{item.id === 'project' && <small>{t.base}</small>}</span>
              <strong>{formatMoney(item.price, language)}</strong>
            </li>
          ))}
          {paidItems.length > 0 && <li className="pe-line-group-title">{t.paidGroup}</li>}
          {paidItems.map((item) => (
            <li key={item.id} data-testid={`estimate-line-${item.id}`}>
              <span>{labelForItem(item.id)}{item.days > 0 && <small>{formatModuleDays(item.days, language)}</small>}</span>
              <strong>{formatMoney(item.price, language)}</strong>
            </li>
          ))}
          {readyContentItem && (
            <>
              <li className="pe-line-group-title">{t.contentGroup}</li>
              <li key={readyContentItem.id} data-testid={`estimate-line-${readyContentItem.id}`}>
                <span>{labelForItem(readyContentItem.id)}</span>
                <strong>{formatMoney(readyContentItem.price, language)}</strong>
              </li>
            </>
          )}
        </ul>
        <p className="pe-total-label">{t.total}</p>
        <p className="pe-total" data-testid="estimate-price">{t.from} {formatMoney(estimate.totalPrice, language)}</p>
        <div className="pe-timeline">
          <span>{t.time}</span>
          <strong data-testid="estimate-days">{timeline}</strong>
        </div>
        <p className={`pe-payment-badge ${estimate.payment === 'after-acceptance' ? 'is-after-acceptance' : 'is-staged'}`} data-testid="estimate-payment">
          {paymentLabel}
        </p>
        <p className="pe-disclaimer" data-testid="estimate-disclaimer">{t.estimateNote}</p>
        <div className="pe-actions">
          <button className="pe-share" type="button" onClick={copySpecification} aria-label={t.copySpecification} data-testid="button-copy-estimate-specification">
            {specificationCopyStatus === 'copied' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {specificationCopyStatus === 'copied' ? t.specificationCopied : t.copySpecification}
          </button>
          {specificationCopyStatus === 'error' && <p className="pe-copy-status is-error" role="status" data-testid="status-copy-estimate-specification">{t.specificationCopyError}</p>}
          {specificationCopyStatus === 'copied' && <p className="pe-copy-status" role="status" data-testid="status-copy-estimate-specification">{t.specificationCopied}</p>}
          <MaxDraftLink className="pe-share pe-share-primary" message={message} language={language} testId="link-estimate-max">{t.max}</MaxDraftLink>
          <a className="pe-share" href={emailUrl} data-testid="link-estimate-email">{t.email}</a>
          <div className="pe-secondary-channels">
            <DynamicContactLink channel="whatsapp" message={message} testId="link-estimate-whatsapp">{t.whatsapp}</DynamicContactLink>
            {TELEGRAM_ENABLED && <DynamicContactLink channel="telegram-share" message={message} testId="link-estimate-telegram">{language === 'ru' ? 'Отправить расчёт в Telegram' : 'Send estimate to Telegram'}</DynamicContactLink>}
          </div>
          <button className="pe-share" type="button" aria-expanded={phoneOpen} aria-controls="estimate-phone-form" onClick={() => setPhoneOpen((open) => !open)} data-testid="button-estimate-phone">
            {t.phoneAction}
          </button>
        </div>
        {phoneOpen && (
          <form className="pe-phone-form" id="estimate-phone-form" {...antiSpam.formInteractionProps} onSubmit={submitPhoneRequest} noValidate data-testid="form-estimate-phone">
            <AntiSpamField inputRef={antiSpam.honeypotRef} testId="honeypot-estimate-phone" />
            <label htmlFor="estimate-name">{t.clientNameLabel}</label>
            <input
              id="estimate-name"
              type="text"
              value={clientName}
              required
              minLength={2}
              maxLength={80}
              aria-invalid={Boolean(clientNameError)}
              aria-describedby={clientNameError ? 'estimate-name-error' : undefined}
              autoComplete="name"
              placeholder={t.clientNamePlaceholder}
              onChange={(event) => { setClientName(event.target.value); setPhoneStatus('idle'); setPhoneStatusMessage(''); }}
              onBlur={() => setPhoneTouched((current) => ({ ...current, name: true }))}
              data-testid="input-estimate-name"
            />
            {clientNameError && <p className="pe-field-error" id="estimate-name-error" role="alert" data-testid="error-estimate-name">{clientNameError}</p>}
            <label htmlFor="estimate-phone">{t.phoneLabel}</label>
            <input
              id="estimate-phone"
              type="tel"
              value={phone}
              required
              minLength={7}
              maxLength={40}
              aria-invalid={Boolean(phoneFieldError)}
              aria-describedby={phoneFieldError ? 'estimate-phone-error' : undefined}
              autoComplete="tel"
              placeholder={t.phonePlaceholder}
              onChange={(event) => { setPhone(event.target.value); setPhoneStatus('idle'); setPhoneStatusMessage(''); }}
              onBlur={() => setPhoneTouched((current) => ({ ...current, phone: true }))}
              data-testid="input-estimate-phone"
            />
            {phoneFieldError && <p className="pe-field-error" id="estimate-phone-error" role="alert" data-testid="error-estimate-phone">{phoneFieldError}</p>}
            <label className="pe-phone-consent">
              <input
                type="checkbox"
                checked={phoneConsent}
                aria-invalid={Boolean(phoneConsentError)}
                aria-describedby={phoneConsentError ? 'estimate-consent-error' : undefined}
                onChange={(event) => setPhoneConsent(event.target.checked)}
                onBlur={() => setPhoneTouched((current) => ({ ...current, consent: true }))}
                data-testid="checkbox-estimate-privacy"
              />
              <span>{t.phoneConsent} <a href="#contact" onClick={(event) => {
                event.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                window.dispatchEvent(new Event('portfolio:open-privacy-policy'));
              }}>{t.privacyPolicy}</a>.</span>
            </label>
            {phoneConsentError && <p className="pe-field-error" id="estimate-consent-error" role="alert" data-testid="error-estimate-consent">{phoneConsentError}</p>}
            <button className="pe-share pe-share-primary" type="submit" disabled={!phoneConsent || phoneStatus === 'sending' || antiSpam.cooldownSeconds > 0} aria-busy={phoneStatus === 'sending'} data-testid="button-send-estimate-phone">
              {phoneStatus === 'sending' ? <><LoaderCircle size={15} className="pe-submit-spinner" aria-hidden="true" />{t.sending}</> : t.sendPhone}
            </button>
            {antiSpam.cooldownSeconds > 0 && <p className="pe-phone-status anti-spam-cooldown" role="status" data-testid="status-estimate-cooldown">{antiSpam.cooldownMessage}</p>}
            {phoneStatus === 'success' && !leadReceipt && <p className="pe-phone-status is-success" role="status" data-testid="status-estimate-phone">{t.phoneSuccess}</p>}
            {phoneStatus === 'logged' && !leadReceipt && <p className="pe-phone-status is-success" role="status" data-testid="status-estimate-phone">{t.phoneLogged}</p>}
            {phoneStatus === 'error' && (
              <div className="pe-phone-status is-error" role="alert" data-testid="status-estimate-phone">
                <p>{phoneStatusMessage || t.phoneError}</p>
                <LeadFallbackActions
                  language={language}
                  message={[message, `Имя: ${clientName.trim()}`, `Контакт: ${phone.trim()}`].join('\n')}
                  testIdPrefix="link-estimate-error"
                />
              </div>
            )}
          </form>
        )}
      </aside>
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
    </section>
  );
}
