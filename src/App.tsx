import { lazy, Suspense, useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Bike,
  Braces,
  Check,
  ChevronLeft,
  ChevronRight,
  Leaf,
  MessageCircle,
  Menu,
  Moon,
  Monitor,
  PackageCheck,
  Ruler,
  Route,
  ScanLine,
  Server,
  Smartphone,
  Sun,
  Workflow,
  X,
} from 'lucide-react';
import { EMAIL_ADDRESS, TELEGRAM_ENABLED, createEmailDraftUrl } from './lib/contact-links';
import { portfolioCopy, type Language } from './lib/portfolio-copy';
import { getBvOsAvailability, LeadSubmissionError, reportBvOsTelemetry, submitLead, type Availability, type LeadConfirmation, type LeadSubmissionResult } from './lib/lead-client';
import { captureCampaignAttribution, isDemoUnavailable, readDemoHttpStatus, trackViewedDemo } from './lib/bv-os-tracking';
import { getNichePersonalization } from './lib/niche-personalization';
import { isViewportRangeVisible, shouldShowFloatingEstimate, shouldShowMobileContactCta } from './lib/floating-estimate';
import { Toaster, toast } from 'sonner';
import ContactForm from './components/contact-form';
import { AntiSpamField } from './components/anti-spam-field';
import { LeadFallbackActions } from './components/lead-fallback-actions';
import { HandoverPackageDialog } from './components/handover-package-dialog';
import { LeadStatusTracker } from './components/lead-status-tracker';
import CrmRolePreview from './components/crm-role-preview';
import DynamicContactLink from './components/dynamic-contact-link';
import RussianTrustSections from './components/russian-trust-sections';
import B2BConcepts from './components/b2b-concepts';
import ProjectCostEstimator, { PROJECT_ESTIMATE_STATE_EVENT } from './components/project-cost-estimator';
import BusinessSavings from './components/business-savings';
import { CalculatorAppShell, CalculatorRouteFallback } from './components/calculators/CalculatorAppShell';
import { hrefFor, hrefForCalculatorPage, getCalculatorRoute } from './lib/calculator-routes';
import { getCalculatorSeo } from './lib/calculator-seo';
import { PROJECT_ESTIMATE_SELECT_EVENT, type ContentSupport, type ProjectType } from './lib/project-cost-estimate';
import { getSolutionFinderSelection } from './lib/solution-finder';
import { useAntiSpam } from './lib/use-anti-spam';
import type { EstimateSnapshot, InquiryValues } from './components/calculators/CalculatorToolPage';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './components/ui/dialog';
import './portfolio.css';
import { LeadConfirmationDialog } from './components/lead-confirmation-dialog';

const ProjectCaseDialog = lazy(() => import('./components/project-case-dialog'));
const CalculatorCatalogPage = lazy(() => import('./components/calculators/CalculatorCatalogPage').then((module) => ({ default: module.CalculatorCatalogPage })));
const CalculatorToolPage = lazy(() => import('./components/calculators/CalculatorToolPage').then((module) => ({ default: module.CalculatorToolPage })));

type Project = {
  index: string;
  title: string;
  category: string;
  description: string;
  task: string;
  solution: string;
  result: string;
  stack: string;
  businessBenefit?: string;
  engineeringFocus?: string;
  features?: string[];
  visual: 'literacy' | 'woodcraft' | 'mobile' | 'api' | 'health' | 'blueprint' | 'courier';
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  state: string;
  url?: string;
};

type HeroPreviewTabId = 'crm' | 'catalogs' | 'websites';
type BusinessConcept = {
  id: string;
  image: string;
  url?: string;
  contactMessage?: { ru: string; en: string };
};

const heroPreviewTabIds: HeroPreviewTabId[] = ['crm', 'catalogs', 'websites'];
const deliveryDemoUrl = 'https://omsk-delivery-55-euv5muuvnq-ey.a.run.app/';
const defaultAvailability: Availability = {
  isAvailable: true,
  nextWindowText: '',
  freeSlots: 2,
  projectStatuses: {},
  configured: false,
  apiOk: true,
};

const contactPhone = '+7 995 515 2981';
const workflowIcons = [ScanLine, Braces, Monitor, Check] as const;
const pricingEstimatorProjects: Record<'businessCard' | 'company' | 'catalog' | 'crm-basic' | 'crm-erp', ProjectType> = {
  businessCard: 'landing',
  company: 'company',
  catalog: 'catalog',
  'crm-basic': 'crm',
  'crm-erp': 'erp',
};

function TelegramAction({
  label,
  unavailableLabel,
  testId,
  className,
}: {
  label: string;
  unavailableLabel: string;
  testId: string;
  className?: string;
}) {
  const actionClassName = `button button-secondary telegram-action${className ? ` ${className}` : ''}`;
  if (!TELEGRAM_ENABLED) {
    return (
      <button
        className={actionClassName}
        type="button"
        disabled
        title={unavailableLabel}
        data-testid={testId}
      >
        {label} <ArrowUpRight size={15} />
      </button>
    );
  }

  return (
    <DynamicContactLink
      className={actionClassName}
      channel="telegram"
      testId={testId}
    >
      {label} <ArrowUpRight size={15} />
    </DynamicContactLink>
  );
}

function QuickContactMenu({
  language,
  label,
  testId,
  className = '',
}: {
  language: Language;
  label: string;
  testId: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const t = portfolioCopy[language];

  useEffect(() => {
    if (!open) return;
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener('pointerdown', closeOnOutsidePointer);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className={`quick-contact-menu ${className}`.trim()} ref={rootRef}>
      <button
        ref={triggerRef}
        className="button button-secondary quick-contact-trigger"
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        data-testid={testId}
      >
        <MessageCircle size={16} aria-hidden="true" />
        <span>{label}</span>
      </button>
      {open && (
        <div className="quick-contact-panel" id={menuId} role="group" aria-label={language === 'ru' ? 'Выберите канал связи' : 'Choose a contact channel'}>
          <DynamicContactLink channel="max" onClick={close} testId={`${testId}-max`}>{t.nav.max}</DynamicContactLink>
          <a href={`mailto:${EMAIL_ADDRESS}`} onClick={close} data-testid={`${testId}-email`}>{t.contact.email}</a>
          {TELEGRAM_ENABLED
            ? <DynamicContactLink channel="telegram" onClick={close} testId={`${testId}-telegram`}>{t.contact.telegram}</DynamicContactLink>
            : <span aria-disabled="true">{t.contact.telegramUnavailable}</span>}
          <DynamicContactLink channel="whatsapp" message={language === 'ru' ? 'Здравствуйте! Хочу обсудить проект.' : 'Hello! I would like to discuss a project.'} onClick={close} testId={`${testId}-whatsapp`}>{t.nav.whatsapp}</DynamicContactLink>
          <DynamicContactLink channel="phone" onClick={close} testId={`${testId}-phone`}>{language === 'ru' ? 'Позвонить' : 'Call'} · {contactPhone}</DynamicContactLink>
        </div>
      )}
    </div>
  );
}

const projects: Project[] = [
  {
    index: '01',
    title: 'Понятный компьютер',
    category: 'Сайт · справочник',
    description: 'Русскоязычный гид по компьютерной грамотности: каталог тем, статьи и поиск по материалам.',
    task: 'Собрать понятную структуру справочника по компьютерной грамотности.',
    solution: 'Организовал разделы, поиск и фильтрацию материалов; проверил основные сценарии навигации.',
    result: 'Опубликованная версия доступна по ссылке; главная страница и материалы справочника открыты без входа.',
    stack: 'React · TypeScript · Vite · Tailwind CSS · LocalStorage',
    visual: 'literacy',
    image: `${import.meta.env.BASE_URL}computer-literacy.jpg`,
    imageAlt: 'Скриншот сайта «Понятный компьютер» с каталогом справочных материалов',
    imageWidth: 1200,
    imageHeight: 850,
    state: 'Скриншот опубликованного сайта',
    url: 'https://ponyatny-computer.netlify.app/',
  },
  {
    index: '02',
    title: 'Столярная мастерская',
    category: 'Сайт · база знаний',
    description: 'Материалы о столярном деле: уроки, планы проектов, справочник пород древесины, глоссарий и безопасность.',
    task: 'Собрать учебный сайт, где столяр найдёт уроки, проекты и справочные материалы.',
    solution: 'Связал тематические разделы, уроки, планы проектов, справочник древесины, глоссарий и материалы по безопасности.',
    result: 'Опубликованная версия доступна по ссылке и служит источником контента для мобильного приложения.',
    stack: 'React · TypeScript · Vite · Tailwind CSS · Quizzes',
    visual: 'woodcraft',
    image: `${import.meta.env.BASE_URL}woodcraft-school.jpg`,
    imageAlt: 'Скриншот сайта «Столярная мастерская» с учебными материалами',
    imageWidth: 1200,
    imageHeight: 850,
    state: 'Скриншот опубликованного сайта',
    url: 'https://stolyarnaya-masterskaya.netlify.app/',
  },
  {
    index: '03',
    title: 'Здоровье в ритме природы',
    category: 'Сайт · справочник',
    description: 'Справочник о здоровом образе жизни: питание, завтрак, бег и восстановление, гимнастика, спина, сон, ходьба и полезные привычки.',
    task: 'Собрать в одном месте вводные материалы о питании, движении, сне и привычках.',
    solution: 'В предоставленной HTML-странице краткие обзоры ведут к полным статьям по девяти темам.',
    result: 'Публичная версия открывается по ссылке; на карточке показан скриншот её главной страницы.',
    stack: 'React · Next.js · Tailwind CSS · HTML · CSS',
    visual: 'health',
    image: `${import.meta.env.BASE_URL}health-guide.webp`,
    imageAlt: 'Скриншот главной страницы сайта «Здоровье в ритме природы» с лесным фоном и заголовком',
    imageWidth: 960,
    imageHeight: 667,
    state: 'Скриншот опубликованного сайта',
    url: 'https://zdorov-snowy.vercel.app/',
  },
  {
    index: '04',
    title: 'Чистый чертёж',
    category: 'Сайт · справочник',
    description: 'Справочник по плотницкому делу для частных застройщиков: чертежи, калькуляторы и база знаний о крышах, лестницах, беседках и полах.',
    task: 'Собрать практический справочник по деревянному строительству для самостоятельной работы.',
    solution: 'Объединил каталог проектов, калькуляторы материалов и конструкций, а также базу знаний с терминами и схемами.',
    result: 'Публичная версия открывается по ссылке; на карточке показан скриншот главной страницы.',
    stack: 'React · TypeScript · Tailwind CSS · Calculators',
    visual: 'blueprint',
    image: `${import.meta.env.BASE_URL}chisty-chertozh.webp`,
    imageAlt: 'Скриншот главной страницы «Чистый чертёж» с каталогом проектов, калькуляторами и базой знаний',
    imageWidth: 960,
    imageHeight: 667,
    state: 'Скриншот опубликованного сайта',
    url: 'https://chisty-chertozh-wood-hayp.bolt.host/',
  },
  {
    index: '05',
    title: 'Основы работы курьером',
    category: 'Сайт · справочник',
    description: 'Справочник: форматы работы, подготовка к смене, типичный заказ, маршрут, эффективность и библиотека знаний.',
    task: 'Собрать практическое введение в работу курьером — от выбора формата до безопасной доставки заказа.',
    solution: 'В HTML-версии есть чек-лист, этапы заказа, советы, мифы о доставке и ответы на частые вопросы.',
    result: 'Публичная версия доступна по ссылке; карточка показывает скриншот главной страницы.',
    stack: 'Next.js · React · TypeScript · PWA · LocalStorage',
    visual: 'courier',
    image: `${import.meta.env.BASE_URL}courier-guide.webp`,
    imageAlt: 'Скриншот главной страницы «Основы работы курьером» с иллюстрацией форматов доставки и маршрутом новичка',
    imageWidth: 960,
    imageHeight: 667,
    state: 'Скриншот опубликованного сайта',
    url: 'https://app-01a220a2-8943-7cb2-ab3d-ceea1fcb13a0-storage.website.yandexcloud.net/',
  },
];

const businessConcepts: BusinessConcept[] = [
  {
    id: 'hlebny-omsk',
    image: `${import.meta.env.BASE_URL}concept-hlebny-omsk.webp`,
    url: 'http://hleb.chvlad0w.beget.tech/',
  },
  {
    id: 'lyumen-photo-studio',
    image: `${import.meta.env.BASE_URL}concept-lyumen-photo-studio.webp`,
    url: 'http://fotostudio.developer-omsk.ru',
  },
  {
    id: 'coffee-shop',
    image: `${import.meta.env.BASE_URL}concept-coffee-shop-preview.webp`,
    url: 'http://kofeinya.developer-omsk.ru/',
  },
  {
    id: 'beauty-salon',
    image: `${import.meta.env.BASE_URL}concept-salon-preview.webp`,
    url: 'http://beauty-salon.developer-omsk.ru/',
  },
  {
    id: 'auto-service',
    image: `${import.meta.env.BASE_URL}concept-auto-service-preview.webp`,
    url: 'http://autoservice.developer-omsk.ru/',
  },
  {
    id: 'barbershop',
    image: `${import.meta.env.BASE_URL}concept-barbershop.webp`,
    url: 'http://barbershop.developer-omsk.ru',
  },
  {
    id: 'stolyarnaya-sloboda',
    image: `${import.meta.env.BASE_URL}concept-stolyarnaya-sloboda.webp`,
    url: 'http://sloboda.developer-omsk.ru',
  },
  {
    id: 'velodvizh-omsk',
    image: `${import.meta.env.BASE_URL}concept-velodvizh-omsk.webp`,
    url: 'http://velodvizh.developer-omsk.ru',
  },
  {
    id: 'siberian-master-55',
    image: `${import.meta.env.BASE_URL}concept-siberian-master-55.webp`,
    url: 'https://siberian-master-55-euv5muuvnq-ey.a.run.app/',
    contactMessage: {
      ru: 'Здравствуйте! Хочу обсудить сайт для ремонта квартир в Омске, как концепт «Сибирский Мастер 55».',
      en: 'Hello! I’d like to discuss a website for apartment renovations in Omsk, based on the Siberian Master 55 concept.',
    },
  },
];

const projectImageSizes = '(max-width: 700px) calc(100vw - 32px), (max-width: 1100px) 50vw, 380px';

function getResponsiveWebpSrcSet(image: string, originalWidth: number) {
  const webpImage = image.replace(/\.jpe?g$/i, '.webp');
  return `${webpImage.replace(/\.webp$/i, '-400.webp')} 400w, ${webpImage.replace(/\.webp$/i, '-768.webp')} 768w, ${webpImage} ${originalWidth}w`;
}

const projectFilters = [
  { id: 'all', kind: 'all' },
  { id: 'calculators', kind: 'category' },
  { id: 'pwa', kind: 'category' },
  { id: 'knowledge', kind: 'category' },
  { id: 'react-next', kind: 'stack' },
] as const;

type ProjectFilter = (typeof projectFilters)[number]['id'];

function readInitialNichePersonalization() {
  if (typeof window === 'undefined') return null;
  try {
    return getNichePersonalization(window.location.search, window.sessionStorage);
  } catch {
    return getNichePersonalization(window.location.search);
  }
}

function matchesProjectFilter(project: Project, filter: ProjectFilter) {
  switch (filter) {
    case 'all':
      return true;
    case 'calculators':
      return project.index === '02' || project.index === '04';
    case 'pwa':
      return project.index === '05';
    case 'knowledge':
      return project.index === '01' || project.index === '02' || project.index === '03' || project.index === '04';
    case 'react-next':
      return project.stack.split(' · ').some((technology) => technology === 'React' || technology === 'Next.js');
    default:
      return false;
  }
}

function EngineeringAuditForm({ language }: { language: Language }) {
  const copy = portfolioCopy[language].audit;
  const antiSpam = useAntiSpam(language);
  const [task, setTask] = useState('');
  const [contact, setContact] = useState('');
  const [method, setMethod] = useState<'max' | 'email' | 'telegram' | ''>('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'logged' | 'error'>('idle');
  const [receipt, setReceipt] = useState<LeadConfirmation | null>(null);
  const [attempted, setAttempted] = useState(false);
  const [antiSpamError, setAntiSpamError] = useState('');
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim());
  const errorMessage = [
    language === 'ru' ? 'Здравствуйте! Хочу запросить бесплатный инженерный разбор.' : 'Hello! I’d like to request a free engineering review.',
    task.trim(),
    contact.trim(),
  ].filter(Boolean).join('\n\n');
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    setAntiSpamError('');
    setReceipt(null);
    if (antiSpam.getHoneypotValue()) {
      setStatus('success');
      antiSpam.startCooldown();
      return;
    }
    if (task.trim().length < 5 || contact.trim().length < 3 || (method === 'email' && !isValidEmail) || !consent || status === 'sending') return;
    const antiSpamCheck = antiSpam.checkBeforeSubmit();
    if (!antiSpamCheck.allowed) {
      if (antiSpamCheck.reason === 'honeypot') {
        setStatus('success');
        antiSpam.startCooldown();
        return;
      }
      setAntiSpamError(antiSpam.getBlockMessage(antiSpamCheck.reason));
      setStatus('error');
      return;
    }
    setStatus('sending');
    try {
      const email = method === 'email' || isValidEmail ? contact.trim() : undefined;
      const result = await submitLead({
        source: 'contact-form',
        language,
        sourceSection: 'Бесплатный инженерный разбор сайта или Excel',
        name: language === 'ru' ? 'Бесплатный инженерный разбор сайта или Excel' : 'Free website or spreadsheet engineering review',
        contact: contact.trim(),
        email,
        preferredMethod: method || (isValidEmail ? 'email' : 'max'),
        message: `${language === 'ru' ? 'Запрос на инженерный разбор' : 'Engineering review request'}:\n${task.trim()}`,
        privacyConsent: true,
        company_site: antiSpam.getHoneypotValue(),
      });
      setReceipt(result.receipt ? {
        ...result.receipt,
        delivery: result.delivery,
        crmFallback: result.crmFallback,
        fallbackMessage: errorMessage,
      } : null);
      setStatus(result.delivery === 'logged' ? 'logged' : 'success');
      antiSpam.startCooldown();
    } catch (error) {
      if (error instanceof LeadSubmissionError && error.status === 429) {
        setAntiSpamError(error.message);
      }
      setStatus('error');
    }
  };
  return (
    <section className="section audit-section" id="engineering-audit" aria-labelledby="audit-heading">
      <div className="container audit-layout">
        <div>
          <p className="section-kicker">{copy.kicker}</p>
          <h2 id="audit-heading">{copy.title}</h2>
          <p className="section-intro">{copy.intro}</p>
        </div>
        <form className="audit-form" {...antiSpam.formInteractionProps} onSubmit={submit} noValidate data-testid="form-engineering-audit">
          <AntiSpamField inputRef={antiSpam.honeypotRef} testId="honeypot-audit" />
          <label htmlFor="audit-task">{copy.taskLabel}</label>
          <input id="audit-task" value={task} onChange={(event) => { setTask(event.target.value); setStatus('idle'); }} maxLength={1000} required data-testid="input-audit-task" placeholder={copy.taskPlaceholder} aria-invalid={attempted && task.trim().length < 5} aria-describedby={attempted && task.trim().length < 5 ? 'audit-task-error' : undefined} />
          {attempted && task.trim().length < 5 && <p className="audit-field-error" id="audit-task-error" role="alert" data-testid="error-audit-task">{copy.taskError}</p>}
          <label htmlFor="audit-contact">{copy.contactLabel}</label>
          <input id="audit-contact" value={contact} onChange={(event) => { setContact(event.target.value); setStatus('idle'); }} maxLength={120} required data-testid="input-audit-contact" placeholder={copy.contactPlaceholder} aria-invalid={attempted && (contact.trim().length < 3 || (method === 'email' && !isValidEmail))} aria-describedby={attempted && method === 'email' && !isValidEmail ? 'audit-email-error' : attempted && contact.trim().length < 3 ? 'audit-contact-error' : undefined} />
          {attempted && contact.trim().length < 3 && <p className="audit-field-error" id="audit-contact-error" role="alert" data-testid="error-audit-contact">{copy.contactError}</p>}
          {attempted && method === 'email' && contact.trim().length >= 3 && !isValidEmail && <p className="audit-field-error" id="audit-email-error" role="alert" data-testid="error-audit-email">{copy.contactEmailError}</p>}
          <label htmlFor="audit-method">{copy.methodLabel}</label>
          <select id="audit-method" value={method} onChange={(event) => { setMethod(event.target.value as typeof method); setStatus('idle'); }} data-testid="select-audit-method">
            <option value="">{copy.methodOptions.none}</option>
            <option value="max">{copy.methodOptions.max}</option>
            <option value="email">{copy.methodOptions.email}</option>
            <option value="telegram">{copy.methodOptions.telegram}</option>
          </select>
          <label className="audit-consent">
            <input type="checkbox" checked={consent} onChange={(event) => { setConsent(event.target.checked); setStatus('idle'); }} required aria-invalid={attempted && !consent} aria-describedby={attempted && !consent ? 'audit-consent-error' : undefined} data-testid="checkbox-audit-consent" />
            <span>{copy.consent}{' '}
              <button type="button" onClick={() => window.dispatchEvent(new Event('portfolio:open-privacy-policy'))} data-testid="button-audit-open-policy">{copy.policy}</button>.
            </span>
          </label>
          {attempted && !consent && <p className="audit-field-error" id="audit-consent-error" role="alert" data-testid="error-audit-consent">{copy.consentError}</p>}
          <button className="button button-primary audit-submit" type="submit" disabled={status === 'sending' || antiSpam.cooldownSeconds > 0} aria-busy={status === 'sending'} data-testid="button-submit-audit">
            {status === 'sending' ? copy.sending : copy.submit}
          </button>
          {status === 'success' && !receipt && <p role="status" className="audit-status is-success" data-testid="status-audit">{copy.success}</p>}
          {status === 'logged' && !receipt && <p role="status" className="audit-status is-logged" data-testid="status-audit">{copy.logged}</p>}
          {antiSpam.cooldownSeconds > 0 && <p role="status" className="anti-spam-cooldown" data-testid="status-audit-cooldown">{antiSpam.cooldownMessage}</p>}
          {status === 'error' && <div className="audit-status is-error" role="alert" data-testid="status-audit">
            <p>{antiSpamError || copy.error}</p>
            <LeadFallbackActions language={language} message={errorMessage} testIdPrefix="link-audit-error" />
          </div>}
        </form>
      </div>
      {receipt && <LeadConfirmationDialog
        language={language}
        leadNumber={receipt.leadNumber}
        estimatedResponseTime={receipt.estimatedResponseTime}
        delivery={receipt.delivery}
        crmFallback={receipt.crmFallback}
        fallbackMessage={receipt.fallbackMessage}
        open
        onOpenChange={(open) => { if (!open) setReceipt(null); }}
      />}
    </section>
  );
}

function detectLanguageFromPath(): Language {
  if (typeof window === 'undefined') return 'ru';
  const segments = window.location.pathname.replace(/\/+$/g, '').split('/');
  const route = segments[segments.length - 1] ?? '';
  return route === 'en' ? 'en' : 'ru';
}

function pricingMessage(plan: { title: string; price: string; term: string; features: string[] }, language: Language) {
  return [
    language === 'ru' ? 'Здравствуйте! Хочу обсудить тариф.' : 'Hello! I would like to discuss this package.',
    `${language === 'ru' ? 'Тариф' : 'Package'}: ${plan.title}`,
    `${language === 'ru' ? 'Стоимость' : 'Price'}: ${plan.price}`,
    `${language === 'ru' ? 'Срок' : 'Timeline'}: ${plan.term}`,
    `${language === 'ru' ? 'Включено' : 'Includes'}:\n${plan.features.map((feature) => `• ${feature}`).join('\n')}`,
  ].join('\n\n');
}

function rememberDemo(name: string) {
  try {
    trackViewedDemo(window.sessionStorage, name);
  } catch {
    // Journey tracking is optional and cannot block a link or request.
  }
}

function ruSlotLabel(count: number) {
  const remainder100 = count % 100;
  const remainder10 = count % 10;
  if (remainder100 >= 11 && remainder100 <= 14) return 'мест';
  if (remainder10 === 1) return 'место';
  if (remainder10 >= 2 && remainder10 <= 4) return 'места';
  return 'мест';
}

function openContactWithContext(detail: {
  message: string;
  contextLabel: string;
  selectedProjectName?: string;
  sourceSection?: string;
  calculatorData?: {
    projectType: string;
    modules: string[];
    materialsOption?: string;
    estimatedPrice: number;
    estimatedDays: number;
  };
}) {
  window.dispatchEvent(new CustomEvent('developer-portfolio:contact-prefill', { detail }));
  document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function ProjectVisual({ project, language }: { project: Project; language: Language }) {
  const text = portfolioCopy[language].visuals;
  if (project.image && project.imageAlt) {
    const imageWidth = project.imageWidth ?? 1200;
    const imageHeight = project.imageHeight ?? 850;
    return (
      <div className={`case-visual case-image case-image-${project.visual}`}>
        <picture>
          <source
            type="image/webp"
            srcSet={getResponsiveWebpSrcSet(project.image, imageWidth)}
            sizes={projectImageSizes}
          />
          <img
            src={project.image}
            alt={project.imageAlt}
            width={imageWidth}
            height={imageHeight}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <span className="project-focus project-focus-overlay" data-testid={`badge-project-focus-${project.index}`}>
          {project.engineeringFocus}
        </span>
        <span className="visual-caption"><ScanLine size={12} /> {portfolioCopy[language].projects.screenshotCaption}</span>
        <div className="project-browser-bar" aria-hidden="true">
          <span className="browser-dots"><i /><i /><i /></span>
          <span className="browser-live">LIVE · R&amp;D</span>
          <span className="browser-host">{project.url ? new URL(project.url).hostname : ''}</span>
        </div>
      </div>
    );
  }

  if (project.visual === 'mobile') {
    return (
      <div className="case-visual case-mobile" role="img" aria-label={text.schematic}>
        <span className="illustration-label">{text.schematic}</span>
        <div className="device">
          <div className="device-camera" />
          <div className="device-app-head"><i /><span>{text.workshop}</span><i /></div>
          <div className="device-lesson"><span>{text.lesson}</span><b>{text.blankSize}</b><i /><i /></div>
          <div className="device-progress"><span /><b>{text.progress}</b><Check size={13} /></div>
          <div className="device-nav"><i /><i /><i /><i /></div>
        </div>
        <div className="offline-chip"><Check size={13} /> {text.offline}</div>
      </div>
    );
  }

  if (project.visual === 'api') {
    return (
      <div className="case-visual case-api" role="img" aria-label={text.schematic}>
        <span className="illustration-label">{text.schematic}</span>
        <div className="api-flow">
          <div className="flow-node"><Monitor size={20} /><b>{text.website}</b><span>{text.learningContent}</span></div>
          <ArrowDownRight className="flow-arrow" size={21} />
          <div className="flow-node flow-api"><Server size={20} /><b>API</b><span>{text.readOnly}</span></div>
          <ArrowDownRight className="flow-arrow" size={21} />
          <div className="flow-node"><Smartphone size={20} /><b>{text.app}</b><span>{text.offline}</span></div>
        </div>
      </div>
    );
  }

  if (project.visual === 'health') {
    return (
    <div className="case-visual case-health" role="img" aria-label={text.schematic}>
      <span className="illustration-label">{text.schematic}</span>
      <div className="health-sun" aria-hidden="true"><Sun size={18} /></div>
      <div className="health-page">
        <div className="health-brand"><Leaf size={15} /><span>{text.natureBrand}</span></div>
        <div className="health-landscape" aria-hidden="true"><i /><i /><i /></div>
        <p className="health-page-kicker">{text.natureKicker}</p>
        <b className="health-page-title">{text.natureTitle}</b>
        <div className="health-topic-row">{text.natureTopics.map((topic) => <span key={topic}>{topic}</span>)}</div>
      </div>
      <div className="health-orbit-note"><Leaf size={13} /> {text.natureNote}</div>
    </div>
    );
  }

  if (project.visual === 'courier') {
    return (
      <div className="case-visual case-courier" role="img" aria-label={text.schematic}>
        <span className="illustration-label">{text.schematic}</span>
        <div className="courier-route-card">
          <div className="courier-route-head"><span>{text.courierOrder}</span><b>{text.courierSteps}</b></div>
          <div className="courier-route-line" aria-hidden="true">
            <span className="route-stop"><PackageCheck size={17} /></span><i />
            <span className="route-stop route-stop-active"><Bike size={17} /></span><i />
            <span className="route-stop"><Route size={17} /></span>
          </div>
          <div className="courier-route-labels">{text.courierLabels.map((label) => <span key={label}>{label}</span>)}</div>
          <div className="courier-route-foot">{text.courierFoot.map((label) => <span key={label}>{label}</span>)}</div>
        </div>
        <div className="courier-badge"><Bike size={14} /> {text.courierFormats}</div>
      </div>
    );
  }

  return (
    <div className="case-visual case-blueprint" role="img" aria-label={text.schematic}>
      <span className="illustration-label">{text.schematic}</span>
      <div className="blueprint-sheet">
        <svg viewBox="0 0 440 230" aria-hidden="true">
          <path className="blueprint-main" d="M72 151 220 54l148 97M91 151l129-84 129 84M104 151v39h232v-39M135 151v39m57-76v76m57-76v76m57-39v39" />
          <path className="blueprint-detail" d="M61 158h318M220 47v-16m-7 8h14M93 202h254m-254-5v10m254-10v10" />
          <path className="blueprint-dash" d="M92 151 220 67l128 84" />
          <circle cx="220" cy="54" r="4" />
          <text x="205" y="222">{text.blueprintTitle}</text>
        </svg>
      </div>
      <div className="blueprint-note"><Ruler size={13} /> {text.blueprintNote}</div>
    </div>
  );
}

function PortfolioHome({ initialLanguage }: { initialLanguage?: Language } = {}) {
  const [language] = useState<Language>(() => initialLanguage ?? detectLanguageFromPath());
  const [nicheProfile] = useState(readInitialNichePersonalization);
  const t = portfolioCopy[language];
  const estimateProjectNames: Record<ProjectType, string> = {
    landing: language === 'ru' ? 'Лендинг / сайт-визитка' : 'Landing page / business card',
    company: language === 'ru' ? 'Сайт компании' : 'Company website',
    catalog: language === 'ru' ? 'Каталог' : 'Catalog',
    crm: language === 'ru' ? 'Базовая CRM' : 'Basic CRM',
    erp: language === 'ru' ? 'B2B-система / ERP' : 'B2B system / ERP',
  };
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [activeSection, setActiveSection] = useState('business-concepts');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectIndex, setProjectIndex] = useState(0);
  const [projectsPerView, setProjectsPerView] = useState(3);
  const [conceptIndex, setConceptIndex] = useState(0);
  const [conceptsPerView, setConceptsPerView] = useState(3);
  const [showAllConcepts, setShowAllConcepts] = useState(false);
  const [showMobileCta, setShowMobileCta] = useState(false);
  const [technologiesOpen, setTechnologiesOpen] = useState(false);
  const [activeHeroPreviewTab, setActiveHeroPreviewTab] = useState<HeroPreviewTabId>('crm');
  const [activeCrmRole, setActiveCrmRole] = useState<'owner' | 'manager' | 'customer'>('owner');
  const [finderGoal, setFinderGoal] = useState<'leads' | 'company' | 'excel' | null>(null);
  const [finderMaterials, setFinderMaterials] = useState<ContentSupport | null>(null);
  const recommendedProject = finderGoal && finderMaterials
    ? getSolutionFinderSelection(finderGoal, finderMaterials).project
    : null;
  const [estimateSummary, setEstimateSummary] = useState({
    project: 'landing' as ProjectType,
    totalPrice: 12000,
    minDays: 3,
    maxDays: 5,
    message: '',
  });
  const [hasEstimateSelection, setHasEstimateSelection] = useState(false);
  const [estimateExpanded, setEstimateExpanded] = useState(false);
  const [showFloatingEstimate, setShowFloatingEstimate] = useState(false);
  const [availability, setAvailability] = useState<Availability>(defaultAvailability);
  const [conceptPreview, setConceptPreview] = useState<{
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  } | null>(null);
  const projectTrackRef = useRef<HTMLDivElement>(null);
  const conceptTrackRef = useRef<HTMLDivElement>(null);
  const localizedProjects = projects.map((project) => ({
    ...project,
    ...t.projects.items[project.index],
  }));
  const visibleProjects = localizedProjects.filter((project) => matchesProjectFilter(project, activeFilter));
  const languageHref = language === 'ru'
    ? `${import.meta.env.BASE_URL}en/`
    : import.meta.env.BASE_URL === './' ? '../' : import.meta.env.BASE_URL;
  const localizedConcepts = businessConcepts.map((concept) => ({
    ...concept,
    ...t.concepts.items[concept.id],
    contactMessage: concept.contactMessage?.[language],
  }));
  const heroPreviewContent = {
    crm: {
      image: `${import.meta.env.BASE_URL}assets/b2b-demo-delivery.webp`,
      alt: language === 'ru'
        ? 'Скриншот интерфейса CRM «ОмскДоставка 55» с заказами и маршрутами курьеров'
        : 'Screenshot of the OmskDelivery 55 CRM interface with orders and courier routes',
      windowTitle: language === 'ru' ? 'ОмскДоставка 55 · облачное демо' : 'OmskDelivery 55 · cloud demo',
    },
    catalogs: {
      image: `${import.meta.env.BASE_URL}concept-hlebny-omsk.webp`,
      alt: language === 'ru'
        ? 'Скриншот каталога «Хлебный Омск» с товарами и категориями'
        : 'Screenshot of the Hlebny Omsk catalog with products and categories',
      windowTitle: language === 'ru' ? 'Хлебный Омск · каталог' : 'Hlebny Omsk · catalog',
    },
    websites: {
      image: `${import.meta.env.BASE_URL}concept-barbershop.webp`,
      alt: language === 'ru'
        ? 'Скриншот демонстрационного сайта барбершопа «Бритва и ломбард»'
        : 'Screenshot of the demo barbershop website “Razor & Pawnshop”',
      windowTitle: language === 'ru' ? 'Бритва и ломбард · демо-сайт' : 'Razor & Pawnshop · demo site',
    },
  }[activeHeroPreviewTab];
  const heroPreviewTabLabels: Record<HeroPreviewTabId, string> = language === 'ru'
    ? {
      crm: 'CRM и B2B-системы',
      catalogs: 'Каталоги и онлайн-запись',
      websites: 'Сайты и лендинги',
    }
    : {
      crm: 'CRM & B2B systems',
      catalogs: 'Catalogs & online booking',
      websites: 'Websites & landing pages',
    };
  const scrollToConcept = (index: number) => {
    const track = conceptTrackRef.current;
    const cards = track?.querySelectorAll<HTMLElement>('.business-concept-card');
    const maxIndex = Math.max(0, localizedConcepts.length - conceptsPerView);
    const targetIndex = Math.max(0, Math.min(index, maxIndex));
    const target = cards?.[targetIndex];
    if (!track || !target) return;
    track.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
    setConceptIndex(targetIndex);
  };

  useEffect(() => {
    if (nicheProfile?.target.surface !== 'concept') return;
    const targetIndex = localizedConcepts.findIndex(({ id }) => id === nicheProfile.target.id);
    if (targetIndex < 0) return;
    const frame = requestAnimationFrame(() => scrollToConcept(targetIndex));
    return () => cancelAnimationFrame(frame);
  }, [nicheProfile?.niche, conceptsPerView, localizedConcepts.length]);

  const scrollToProject = (index: number) => {
    const track = projectTrackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll<HTMLElement>('.project-card');
    const maxIndex = Math.max(0, visibleProjects.length - projectsPerView);
    const targetIndex = Math.max(0, Math.min(index, maxIndex));
    const target = cards[targetIndex];
    if (!target) return;
    track.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
    setProjectIndex(targetIndex);
  };

  const selectEstimatorProject = (project: ProjectType) => {
    window.dispatchEvent(new CustomEvent(PROJECT_ESTIMATE_SELECT_EVENT, { detail: { project } }));
    document.getElementById('cost-estimator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const applySolutionFinder = () => {
    if (!recommendedProject) return;
    document.getElementById('cost-estimator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const requestEstimateDiscussion = () => {
    const message = estimateSummary.message || `${language === 'ru' ? 'Здравствуйте! Хочу обсудить предварительную смету.' : 'Hello! I would like to discuss this preliminary estimate.'}\n${t.floatingEstimate.project}: ${estimateProjectNames[estimateSummary.project]}\n${t.floatingEstimate.total}: ${new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-US').format(estimateSummary.totalPrice)} ₽\n${t.floatingEstimate.days}: ${estimateSummary.minDays}–${estimateSummary.maxDays} ${language === 'ru' ? 'рабочих дней' : 'business days'}`;
    openContactWithContext({
      message,
      contextLabel: `${language === 'ru' ? 'Смета калькулятора' : 'Calculator estimate'}: ${estimateProjectNames[estimateSummary.project]} · ${new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-US').format(estimateSummary.totalPrice)} ₽ · ${estimateSummary.minDays}–${estimateSummary.maxDays} ${language === 'ru' ? 'дн.' : 'days'}`,
      selectedProjectName: estimateProjectNames[estimateSummary.project],
      sourceSection: 'Калькулятор сметы',
      calculatorData: {
        projectType: estimateSummary.project,
        modules: estimateSummary.message.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).slice(0, 20),
        estimatedPrice: estimateSummary.totalPrice,
        estimatedDays: estimateSummary.maxDays,
      },
    });
  };
  const requestPricingDiscussion = (plan: (typeof t.pricing.plans)[number]) => {
    openContactWithContext({
      message: pricingMessage(plan, language),
      contextLabel: `${language === 'ru' ? 'Выбран тариф' : 'Selected package'}: ${plan.title}`,
      selectedProjectName: plan.title,
      sourceSection: 'Тарифы',
    });
  };

  const handleHeroPreviewTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    let nextIndex: number | undefined;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % heroPreviewTabIds.length;
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + heroPreviewTabIds.length) % heroPreviewTabIds.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = heroPreviewTabIds.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    const nextTab = heroPreviewTabIds[nextIndex];
    setActiveHeroPreviewTab(nextTab);
    requestAnimationFrame(() => document.getElementById(`hero-preview-tab-${nextTab}`)?.focus());
  };

  useEffect(() => {
    let active = true;
    getBvOsAvailability()
      .then((result) => {
        if (!active || !result) return;
        setAvailability({ ...result, freeSlots: Number.isFinite(result.freeSlots) ? result.freeSlots : 2 });
        if (result.configured && !result.apiOk) {
          void reportBvOsTelemetry({
            event: 'showcase_api_failed',
            endpoint: '/api/public/showcase',
            error: 'crm_response_unavailable',
          });
        }
      })
      .catch(() => {
        // The fallback badge remains visible when the CRM or its proxy is unavailable.
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const updateEstimate = (event: Event) => {
      const detail = (event as CustomEvent<{ project?: ProjectType; totalPrice?: number; minDays?: number; maxDays?: number; message?: string; hasUserSelection?: boolean }>).detail;
      if (!detail?.project || typeof detail.totalPrice !== 'number' || typeof detail.minDays !== 'number' || typeof detail.maxDays !== 'number') return;
      if (detail.hasUserSelection) setHasEstimateSelection(true);
      setEstimateSummary({
        project: detail.project,
        totalPrice: detail.totalPrice,
        minDays: detail.minDays,
        maxDays: detail.maxDays,
        message: detail.message ?? '',
      });
    };
    window.addEventListener(PROJECT_ESTIMATE_STATE_EVENT, updateEstimate);
    return () => window.removeEventListener(PROJECT_ESTIMATE_STATE_EVENT, updateEstimate);
  }, []);

  useEffect(() => {
    if (!finderGoal || !finderMaterials || !recommendedProject) return;
    const selection = getSolutionFinderSelection(finderGoal, finderMaterials);
    window.dispatchEvent(new CustomEvent(PROJECT_ESTIMATE_SELECT_EVENT, { detail: selection }));
  }, [finderGoal, finderMaterials, recommendedProject]);

  useEffect(() => {
    const updateFloating = () => {
      const protectedContentInView = ['.pricing-notes', '.footer'].some((selector) => {
        const bounds = document.querySelector(selector)?.getBoundingClientRect();
        return !!bounds && isViewportRangeVisible(bounds.top, bounds.bottom, window.innerHeight);
      });
      setShowFloatingEstimate(
        shouldShowFloatingEstimate(hasEstimateSelection, window.scrollY, window.innerHeight, protectedContentInView),
      );
    };
    updateFloating();
    window.addEventListener('scroll', updateFloating, { passive: true });
    window.addEventListener('resize', updateFloating);
    return () => {
      window.removeEventListener('scroll', updateFloating);
      window.removeEventListener('resize', updateFloating);
    };
  }, [hasEstimateSelection]);

  useEffect(() => {
    const updateCardsPerView = () => {
      setConceptsPerView(window.innerWidth <= 680 ? 1 : window.innerWidth <= 900 ? 2 : 3);
    };
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  useEffect(() => {
    const updateProjectsPerView = () => {
      setProjectsPerView(window.innerWidth <= 680 ? 1 : window.innerWidth <= 900 ? 2 : 3);
    };
    updateProjectsPerView();
    window.addEventListener('resize', updateProjectsPerView);
    return () => window.removeEventListener('resize', updateProjectsPerView);
  }, []);

  useEffect(() => {
    const sectionIds = ['business-concepts', 'b2b-concepts', 'cost-estimator', 'pricing', 'contact'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter((section): section is HTMLElement => Boolean(section));
    if (!sections.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)[0];
      if (current) setActiveSection(current.target.id);
    }, { rootMargin: '-84px 0px -68% 0px', threshold: 0 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const track = projectTrackRef.current;
    if (!track) return;
    const updateIndex = () => {
      const cards = Array.from(track.querySelectorAll<HTMLElement>('.project-card'));
      if (!cards.length) {
        setProjectIndex(0);
        return;
      }
      const maxIndex = Math.max(0, cards.length - projectsPerView);
      const trackLeft = track.getBoundingClientRect().left;
      const closest = cards.reduce((best, card, index) =>
        Math.abs(card.getBoundingClientRect().left - trackLeft) <
        Math.abs(cards[best].getBoundingClientRect().left - trackLeft) ? index : best, 0);
      setProjectIndex(Math.min(closest, maxIndex));
    };
    updateIndex();
    track.addEventListener('scroll', updateIndex, { passive: true });
    return () => track.removeEventListener('scroll', updateIndex);
  }, [activeFilter, projectsPerView, visibleProjects.length]);

  useEffect(() => {
    projectTrackRef.current?.scrollTo({ left: 0, behavior: 'auto' });
    setProjectIndex(0);
  }, [activeFilter, projectsPerView]);

  useEffect(() => {
    const track = conceptTrackRef.current;
    if (!track) return;
    const updateIndex = () => {
      const cards = Array.from(track.querySelectorAll<HTMLElement>('.business-concept-card'));
      if (!cards.length) return;
      const maxIndex = Math.max(0, cards.length - conceptsPerView);
      const closest = cards.reduce((best, card, index) =>
        Math.abs(card.offsetLeft - track.scrollLeft) < Math.abs(cards[best].offsetLeft - track.scrollLeft) ? index : best, 0);
      setConceptIndex(Math.min(closest, maxIndex));
    };
    updateIndex();
    track.addEventListener('scroll', updateIndex, { passive: true });
    return () => track.removeEventListener('scroll', updateIndex);
  }, [showAllConcepts, conceptsPerView]);

  useEffect(() => {
    const updateCta = () => {
      const contact = document.getElementById('contact');
      const contactBounds = contact?.getBoundingClientRect();
      const contactInView = !!contactBounds && isViewportRangeVisible(contactBounds.top, contactBounds.bottom, window.innerHeight);
      const protectedContentInView = ['.pricing-notes', '.footer'].some((selector) => {
        const bounds = document.querySelector(selector)?.getBoundingClientRect();
        return !!bounds && isViewportRangeVisible(bounds.top, bounds.bottom, window.innerHeight);
      });
      setShowMobileCta(shouldShowMobileContactCta(window.scrollY, contactInView, protectedContentInView));
    };
    updateCta();
    window.addEventListener('scroll', updateCta, { passive: true });
    return () => window.removeEventListener('scroll', updateCta);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.seo.title;

    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = t.seo.description;

    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = t.seo.title;

    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = t.seo.ogDescription;

    const ogLocale = document.querySelector<HTMLMetaElement>('meta[property="og:locale"]');
    if (ogLocale) ogLocale.content = language === 'ru' ? 'ru_RU' : 'en_US';

    const twitterTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.content = t.seo.title;

    const twitterDescription = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.content = t.seo.ogDescription;
  }, [language, t]);

  useEffect(() => {
    try {
      if (window.localStorage.getItem('developer-portfolio-theme') === 'dark') {
        setTheme('dark');
      }
    } catch {
      // The page remains in the default light theme if storage is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('developer-portfolio-theme', theme);
    } catch {
      // Theme selection still works for the current page if storage is unavailable.
    }
  }, [theme]);

  const closeMenu = () => setMenuOpen(false);
  const openProject = (project: Project) => {
    rememberDemo(project.title);
    setSelectedProject(project);
  };
  const renderPricingCard = (plan: (typeof t.pricing.plans)[number]) => {
    const isRecommended = !!recommendedProject && pricingEstimatorProjects[plan.id] === recommendedProject;
    return (
      <article className={`price-card${plan.id === 'company' || plan.id === 'crm-basic' ? ' price-featured' : ''}${plan.id === 'company' ? ' price-popular' : ''}${plan.id === 'crm-basic' ? ' price-payback' : ''}${plan.id.startsWith('crm-') ? ' price-crm' : ''}${isRecommended ? ' is-recommended' : ''} reveal${plan.id === 'company' || plan.id === 'crm-basic' ? ' reveal-late' : ''}`} key={plan.id} data-testid={`card-pricing-${plan.id}`}>
        <div className={`price-card-header${plan.id === 'company' ? ' price-card-header-popular' : ''}${plan.id === 'crm-basic' ? ' price-card-header-payback' : ''}`}>
          <div className="price-card-meta">
            <span className="price-number">{plan.kicker}</span>
            {plan.id === 'company' && (
              <span className="price-popular-badge" data-testid="badge-popular-plan-company">
                {language === 'ru' ? 'Популярный выбор' : 'Popular choice'}
              </span>
            )}
            {plan.id === 'crm-basic' && (
              <span className="price-payback-badge" data-testid="badge-payback-plan-crm-basic">
                {language === 'ru' ? 'Окупаемость ~6 мес.' : 'Payback ~6 months'}
              </span>
            )}
          </div>
          {isRecommended && <span className="price-recommended" data-testid={`badge-recommended-plan-${plan.id}`}>{t.solutionFinder.recommendation}</span>}
          <h3>{plan.title}</h3>
          {plan.subtitle && <p className="price-subtitle" data-testid={`text-pricing-subtitle-${plan.id}`}>{plan.subtitle}</p>}
          <p className="price-amount">{plan.price}</p>
        </div>
        <ul className="price-features">
          {plan.features.map((feature) => (
            <li key={feature}>
              <Check size={14} aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <p className="price-term">{plan.term}</p>
        <button
          className="button button-primary price-select"
          type="button"
          onClick={() => requestPricingDiscussion(plan)}
          data-testid={`button-price-select-${plan.id}`}
        >
          {t.pricing.select} <ArrowUpRight size={15} />
        </button>
        <a
          className="button button-secondary price-select price-email-select"
          href={createEmailDraftUrl(
            language === 'ru' ? `Обсуждение тарифа: ${plan.title}` : `Package inquiry: ${plan.title}`,
            pricingMessage(plan, language),
          )}
          data-testid={`link-price-email-${plan.id}`}
        >
          {t.contact.email} <ArrowUpRight size={15} />
        </a>
        <button
          className="button button-secondary price-select price-estimator-select"
          type="button"
          onClick={() => selectEstimatorProject(pricingEstimatorProjects[plan.id])}
          data-testid={`button-price-estimate-${plan.id}`}
        >
          {t.pricing.configure}
        </button>
      </article>
    );
  };

  return (
    <div className={`portfolio${showMobileCta ? ' has-mobile-cta' : ''}${showFloatingEstimate ? ' has-floating-estimate' : ''}${estimateExpanded ? ' has-expanded-estimate' : ''}`} id="top" data-theme={theme}>
      <header className="site-header">
        <nav className="container nav-bar" aria-label={t.nav.aria}>
          <a className="brand" href="#top" onClick={closeMenu} aria-label={t.nav.home}>
            <img
              className="brand-logo-mark"
              src={`${import.meta.env.BASE_URL}${theme === 'dark' ? 'brand-vladislav-mark-dark.svg' : 'brand-vladislav-mark.svg'}`}
              alt=""
              aria-hidden="true"
            />
          </a>
          <div className={`nav-links${menuOpen ? ' is-open' : ''}`} id="primary-links">
            <a className={activeSection === 'business-concepts' ? 'is-active' : ''} href="#business-concepts" aria-current={activeSection === 'business-concepts' ? 'location' : undefined} onClick={closeMenu}>{t.nav.projects}</a>
            <a className={activeSection === 'b2b-concepts' ? 'is-active' : ''} href="#b2b-concepts" aria-current={activeSection === 'b2b-concepts' ? 'location' : undefined} onClick={closeMenu}>{t.nav.crm}</a>
            <a className={activeSection === 'cost-estimator' ? 'is-active' : ''} href="#cost-estimator" aria-current={activeSection === 'cost-estimator' ? 'location' : undefined} onClick={closeMenu}>{t.nav.calculator}</a>
            <a className={activeSection === 'pricing' ? 'is-active' : ''} href="#pricing" aria-current={activeSection === 'pricing' ? 'location' : undefined} onClick={closeMenu}>{t.nav.pricing}</a>
            <a className={activeSection === 'contact' ? 'is-active' : ''} href="#contact" aria-current={activeSection === 'contact' ? 'location' : undefined} onClick={closeMenu}>{t.nav.contact}</a>
          </div>
          <div className="header-actions">
            <a className="language-toggle" href={languageHref} lang={language === 'ru' ? 'en' : 'ru'} aria-label={t.language.linkLabel} data-testid="link-language-toggle">{t.language.switchLabel}</a>
            <button
              className="theme-toggle"
              type="button"
              aria-label={theme === 'light' ? t.theme.switchToDark : t.theme.switchToLight}
              title={theme === 'light' ? t.theme.switchToDark : t.theme.switchToLight}
              aria-pressed={theme === 'dark'}
              onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
              data-testid="button-theme-toggle"
            >
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <QuickContactMenu language={language} label={language === 'ru' ? 'Связаться' : 'Contact'} className="header-contact-menu" testId="button-header-contact-menu" />
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="primary-links"
              onClick={() => setMenuOpen((open) => !open)}
              data-testid="button-menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy-block">
              <p className="eyebrow">{t.hero.eyebrow}</p>
              <p
                className={`hero-availability${availability.isAvailable ? ' is-available' : ''}`}
                aria-live="polite"
                data-testid="status-availability"
              >
                {availability.isAvailable
                  ? (language === 'ru'
                    ? `Свободно ${availability.freeSlots} ${ruSlotLabel(availability.freeSlots)} на разработку · Омск и РФ`
                    : `${availability.freeSlots} development slots available · Omsk & Russia`)
                  : (availability.nextWindowText || (language === 'ru' ? 'Запись на следующую неделю · Омск и РФ' : 'Booking for next week · Omsk & Russia'))}
              </p>
              <h1>
                {t.hero.title}{' '}
                <span><span className="hero-key-accent">{t.hero.titleAccentLead}</span>{t.hero.titleAccent}</span>
              </h1>
              <p className="hero-copy">{t.hero.description}</p>
              <div className="hero-actions">
                <a className="button button-primary hero-primary" href="#cost-estimator" data-testid="link-hero-calculator">{t.hero.calculateCta} <ArrowUpRight size={16} /></a>
                <a className="button button-secondary" href="#b2b-concepts" data-testid="link-hero-crm-demo">{t.hero.crmDemoCta} <ArrowUpRight size={16} /></a>
              </div>
              <p className="hero-deal-line" data-testid="text-hero-deal-line">{t.hero.dealLine}</p>
              <QuickContactMenu language={language} label={language === 'ru' ? 'Выбрать канал связи' : 'Choose a contact channel'} className="hero-contact-menu" testId="button-hero-contact-menu" />
              <p className="hero-direct-note" data-testid="text-hero-direct-note">{t.hero.directNote}</p>
              <ul className="hero-benefits" aria-label={language === 'ru' ? 'Преимущества работы' : 'Project benefits'}>
                {t.hero.trustBadges.map((badge) => (
                  <li key={badge}><Check size={15} aria-hidden="true" /><span>{badge}</span></li>
                ))}
              </ul>
            </div>
            <div className="hero-showcase reveal">
              <div
                className="hero-preview-tabs"
                role="tablist"
                aria-label={language === 'ru' ? 'Примеры проектов' : 'Project examples'}
                data-testid="tablist-hero-preview"
              >
                {heroPreviewTabIds.map((tabId, index) => (
                  <button
                    key={tabId}
                    id={`hero-preview-tab-${tabId}`}
                    className="hero-preview-tab"
                    type="button"
                    role="tab"
                    aria-selected={activeHeroPreviewTab === tabId}
                    aria-controls="hero-preview-panel"
                    tabIndex={activeHeroPreviewTab === tabId ? 0 : -1}
                    onClick={() => setActiveHeroPreviewTab(tabId)}
                    onKeyDown={(event) => handleHeroPreviewTabKeyDown(event, index)}
                    data-testid={`button-hero-preview-tab-${tabId}`}
                  >
                    {heroPreviewTabLabels[tabId]}
                  </button>
                ))}
              </div>
              {activeHeroPreviewTab === 'crm' && (
                <div className="crm-role-switch-wrap">
                  <div className="crm-role-switch" role="group" aria-label={language === 'ru' ? 'Роль в CRM' : 'CRM role'} data-testid="group-crm-roles">
                    {(['owner', 'manager', 'customer'] as const).map((role) => (
                      <button key={role} type="button" aria-pressed={activeCrmRole === role} onClick={() => setActiveCrmRole(role)} data-testid={`button-crm-role-${role}`}>
                        {t.hero.crmRoles[role]}
                      </button>
                    ))}
                  </div>
                  <p className="crm-role-description" aria-live="polite" data-testid="text-crm-role-description">{t.hero.crmRoleDescriptions[activeCrmRole]}</p>
                </div>
              )}
              <div
                id="hero-preview-panel"
                className="hero-preview-panel"
                role="tabpanel"
                aria-labelledby={`hero-preview-tab-${activeHeroPreviewTab}`}
                tabIndex={0}
                data-testid={`panel-hero-preview-${activeHeroPreviewTab}`}
              >
                <figure className="hero-preview-figure">
                  <div className="hero-browser-frame">
                    <div className="hero-browser-toolbar">
                      <span className="hero-browser-dots" aria-hidden="true"><i /><i /><i /></span>
                      <span className="hero-browser-address">{heroPreviewContent.windowTitle}</span>
                    </div>
                    {activeHeroPreviewTab === 'crm' ? (
                      <CrmRolePreview role={activeCrmRole} views={t.hero.crmRoleViews} language={language} />
                    ) : (
                      <img
                        className="hero-preview-image"
                        src={heroPreviewContent.image}
                        srcSet={getResponsiveWebpSrcSet(heroPreviewContent.image, 1440)}
                        sizes="(max-width: 900px) calc(100vw - 72px), 44vw"
                        alt={heroPreviewContent.alt}
                        width="1440"
                        height="900"
                        fetchPriority="high"
                        data-testid={`img-hero-preview-${activeHeroPreviewTab}`}
                      />
                    )}
                  </div>
                  <figcaption className="hero-preview-details">
                    {activeHeroPreviewTab === 'crm' ? (
                      <>
                        <span className="hero-preview-badge">
                          <Check size={14} aria-hidden="true" />
                          {isDemoUnavailable(readDemoHttpStatus(availability.projectStatuses, 'omsk-delivery-55', 'ОмскДоставка 55'))
                            ? (language === 'ru' ? 'Демо временно недоступно' : 'Demo temporarily unavailable')
                            : language === 'ru' ? `Демо · ${t.hero.crmRoles[activeCrmRole]}` : `Demo · ${t.hero.crmRoles[activeCrmRole]}`}
                        </span>
                        {isDemoUnavailable(readDemoHttpStatus(availability.projectStatuses, 'omsk-delivery-55', 'ОмскДоставка 55')) ? (
                          <button
                            className="hero-preview-cta"
                            type="button"
                            onClick={() => openContactWithContext({
                              message: language === 'ru'
                                ? 'Здравствуйте! Хочу получить доступ к демо «ОмскДоставка 55».'
                                : 'Hello! I would like access to the OmskDelivery 55 demo.',
                              contextLabel: language === 'ru' ? 'Запрошен доступ к демо: ОмскДоставка 55' : 'Demo access requested: OmskDelivery 55',
                              selectedProjectName: 'ОмскДоставка 55',
                              sourceSection: 'Hero · CRM-демо',
                            })}
                            data-testid="button-hero-preview-request-access"
                          >
                            {language === 'ru' ? 'Запросить доступ к демо →' : 'Request demo access →'}
                          </button>
                        ) : (
                          <a
                            className="hero-preview-cta"
                            href={deliveryDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => {
                              rememberDemo('ОмскДоставка 55');
                              toast.info(language === 'ru'
                                ? 'Запускаем облачный стенд в Google Cloud (первый старт занимает 3–5 секунд)...'
                                : 'Starting the Google Cloud demo (the first start takes 3–5 seconds)...');
                            }}
                            data-testid="link-hero-preview-live-demo"
                          >
                            {language === 'ru' ? 'Открыть живое демо →' : 'Open live demo →'}
                          </a>
                        )}
                      </>
                    ) : (
                      <p className="hero-preview-caption">
                        {activeHeroPreviewTab === 'catalogs'
                          ? (language === 'ru'
                            ? 'Каталог товаров, фильтры и приём заказов'
                            : 'Product catalog, filters, and order intake')
                          : (language === 'ru'
                            ? 'Атмосферный сайт компании и запись клиентов'
                            : 'Atmospheric company website and client booking')}
                      </p>
                    )}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="section business-concepts" id="business-concepts" aria-labelledby="business-concepts-heading" data-testid="section-business-concepts">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <p className="section-kicker">{t.concepts.kicker}</p>
                <h2 id="business-concepts-heading">{t.concepts.title}</h2>
              </div>
              <p className="section-intro">{t.concepts.intro}</p>
            </div>
            <div className={`concept-carousel${showAllConcepts ? ' is-expanded' : ''}`}>
              <div className="concept-carousel-controls" role="group" aria-label={language === 'ru' ? 'Управление примерами' : 'Example carousel controls'}>
                {!showAllConcepts && <button className="concept-arrow" type="button" aria-label={language === 'ru' ? 'Предыдущий пример' : 'Previous example'} disabled={conceptIndex === 0} onClick={() => scrollToConcept(Math.max(0, conceptIndex - 1))} data-testid="button-concept-previous"><ChevronLeft size={19} /></button>}
                <button className="concept-show-all" type="button" aria-expanded={showAllConcepts} onClick={() => { setShowAllConcepts((expanded) => !expanded); setConceptIndex(0); if (!showAllConcepts) conceptTrackRef.current?.scrollTo({ left: 0 }); }} data-testid="button-concepts-show-all">
                  {showAllConcepts ? (language === 'ru' ? 'Показать карусель' : 'Show carousel') : (language === 'ru' ? 'Показать все работы' : 'Show all work')}
                </button>
                {!showAllConcepts && <button className="concept-arrow" type="button" aria-label={language === 'ru' ? 'Следующий пример' : 'Next example'} disabled={conceptIndex >= localizedConcepts.length - conceptsPerView} onClick={() => scrollToConcept(conceptIndex + 1)} data-testid="button-concept-next"><ChevronRight size={19} /></button>}
              </div>
              <div className={`business-concept-grid${showAllConcepts ? ' is-grid' : ' is-carousel'}`} ref={conceptTrackRef} role="region" aria-roledescription={language === 'ru' ? 'Карусель' : 'Carousel'} aria-label={language === 'ru' ? 'Концепции сайтов для бизнеса' : 'Business website concepts'}>
              {localizedConcepts.map(({ id, title, description, image, imageAlt, url, contactMessage }, index) => {
                const isNicheMatch = nicheProfile?.target.surface === 'concept' && nicheProfile.target.id === id;
                return (
                <article className={`business-concept-card reveal${isNicheMatch ? ' is-niche-highlight' : ''}`} key={id} role="group" aria-roledescription={language === 'ru' ? 'Слайд' : 'Slide'} aria-label={`${index + 1} ${language === 'ru' ? 'из' : 'of'} ${localizedConcepts.length}`} data-niche-highlight={isNicheMatch || undefined} data-testid={`card-business-concept-${id}`}>
                  <picture className="concept-screenshot" data-testid={`visual-business-concept-${id}`}>
                    {image.endsWith('.webp') && <source type="image/webp" srcSet={getResponsiveWebpSrcSet(image, 1440)} sizes={projectImageSizes} />}
                    <img
                      src={image}
                      alt={imageAlt}
                      width={1440}
                      height={900}
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                  <div className="business-concept-body">
                    {isNicheMatch && <span className="niche-match-badge">{language === 'ru' ? 'Под ваш запрос' : 'Matched to your niche'}</span>}
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <div className="concept-actions">
                      {url && !isDemoUnavailable(readDemoHttpStatus(availability.projectStatuses, id, title)) ? (
                      <a
                        className="button button-secondary concept-live-link"
                        href={url}
                        target={url.includes('.vercel.app') ? '_self' : '_blank'}
                        rel={url.includes('.vercel.app') ? undefined : 'noopener noreferrer'}
                        onClick={() => rememberDemo(title)}
                        data-testid={`link-live-concept-${id}`}
                      >
                        {t.concepts.openSite} <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                      ) : url ? null : (
                        <button
                          className="button button-secondary concept-live-link"
                          type="button"
                          aria-haspopup="dialog"
                          onClick={() => {
                            rememberDemo(title);
                            setConceptPreview({ title, description, image, imageAlt });
                          }}
                          data-testid={`link-live-concept-${id}`}
                        >
                          {t.concepts.previewConcept} <ArrowUpRight size={15} aria-hidden="true" />
                        </button>
                      )}
                      <button
                        className="button button-primary concept-cta"
                        type="button"
                        onClick={() => openContactWithContext({
                          message: contactMessage ?? t.concepts.whatsappMessage(title),
                          contextLabel: `${language === 'ru' ? 'Выбран прототип' : 'Selected concept'}: ${title}`,
                          selectedProjectName: title,
                          sourceSection: 'Каталог концептов',
                        })}
                        data-testid={`link-business-concept-${id}`}
                      >
                        {language === 'ru' ? 'Заказать адаптацию' : 'Request adaptation'} <ArrowUpRight size={15} />
                      </button>
                      {url && isDemoUnavailable(readDemoHttpStatus(availability.projectStatuses, id, title)) && (
                        <button
                          className="button button-secondary concept-live-link"
                          type="button"
                          onClick={() => openContactWithContext({
                            message: language === 'ru' ? `Здравствуйте! Хочу получить доступ к демо «${title}».` : `Hello! I would like access to the “${title}” demo.`,
                            contextLabel: `${language === 'ru' ? 'Запрошен доступ к демо' : 'Demo access requested'}: ${title}`,
                            selectedProjectName: title,
                            sourceSection: 'Каталог концептов',
                          })}
                          data-testid={`button-live-concept-request-access-${id}`}
                        >
                          {language === 'ru' ? 'Запросить доступ к демо' : 'Request demo access'} <ArrowUpRight size={15} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
                );
              })}
              </div>
              {!showAllConcepts && <div className="concept-dots" role="group" aria-label={language === 'ru' ? 'Выбрать положение карусели' : 'Choose carousel position'}>
                {Array.from({ length: Math.max(1, localizedConcepts.length - conceptsPerView + 1) }, (_, index) => (
                  <button key={index} className={`concept-dot${conceptIndex === index ? ' is-active' : ''}`} type="button" aria-label={`${language === 'ru' ? 'Показать начиная с примера' : 'Show starting from example'} ${index + 1}`} aria-current={conceptIndex === index ? 'true' : undefined} onClick={() => scrollToConcept(index)} data-testid={`button-concept-dot-${index + 1}`} />
                ))}
              </div>}
            </div>
            <p className="business-concept-note" data-testid="text-business-concept-note">{t.concepts.note}</p>
          </div>
        </section>

        <B2BConcepts
          language={language}
          projectStatuses={availability.projectStatuses}
          highlightSystemId={nicheProfile?.target.surface === 'b2b' ? nicheProfile.target.id : undefined}
          onRequestAdaptation={(title, message) => openContactWithContext({
            message,
            contextLabel: `${language === 'ru' ? 'Выбрана система' : 'Selected system'}: ${title}`,
            selectedProjectName: title,
            sourceSection: 'B2B-системы и CRM',
          })}
          onRequestDemoAccess={(title) => openContactWithContext({
            message: language === 'ru' ? `Здравствуйте! Хочу получить доступ к демо «${title}».` : `Hello! I would like access to the “${title}” demo.`,
            contextLabel: `${language === 'ru' ? 'Запрошен доступ к демо' : 'Demo access requested'}: ${title}`,
            selectedProjectName: title,
            sourceSection: 'B2B-системы и CRM',
          })}
        />
        <div className="container">
          <BusinessSavings language={language} />
        </div>

        <section className="section process" id="process">
          <div className="container">
            <div className="section-head reveal">
              <div><p className="section-kicker">{t.process.kicker}</p><h2>{t.process.title}</h2></div>
              <p className="section-intro">{t.process.intro}</p>
            </div>
            <div className="process-grid">
              {t.process.steps.map(({ title, text, detail, artifact }, index) => {
                const number = `0${index + 1}`;
                const Icon = workflowIcons[index];
                return (
                <article className={`process-step reveal${index > 1 ? ' reveal-late' : ''}`} key={number}>
                  <div className="step-top"><span>{number}</span><Icon size={19} strokeWidth={1.6} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {detail && <p className="process-step-note">{detail}</p>}
                  <p className="process-artifact" data-testid={`text-process-artifact-${number}`}><span>{language === 'ru' ? 'Результат этапа' : 'Stage result'}</span>{artifact.replace(language === 'ru' ? 'Результат этапа · ' : 'Stage result · ', '')}</p>
                  {index < t.process.steps.length - 1 && <ChevronRight className="step-next" size={17} aria-hidden="true" />}
                </article>
              );})}
            </div>
            <div className="process-caption"><Workflow size={16} /><span>{t.process.caption}</span></div>
            <HandoverPackageDialog copy={t.handover} />
          </div>
        </section>

        <section className="section solution-finder" aria-labelledby="solution-finder-heading" data-testid="solution-finder">
          <div className="container">
            <div className="section-head">
              <div><p className="section-kicker">{t.solutionFinder.kicker}</p><h2 id="solution-finder-heading">{t.solutionFinder.title}</h2></div>
              <p className="section-intro">{t.solutionFinder.intro}</p>
            </div>
            <fieldset className="finder-question">
              <legend>{t.solutionFinder.goal}</legend>
              <div className="finder-options">
                {(['leads', 'company', 'excel'] as const).map((goal) => (
                  <label className={`finder-option${finderGoal === goal ? ' is-selected' : ''}`} key={goal}>
                    <input type="radio" name="finder-goal" checked={finderGoal === goal} onChange={() => setFinderGoal(goal)} data-testid={`input-finder-goal-${goal}`} />
                    <span>{t.solutionFinder.goals[goal]}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className="finder-question">
              <legend>{t.solutionFinder.materials}</legend>
              <div className="finder-options">
                {(['ready', 'help'] as const).map((materials) => (
                  <label className={`finder-option${finderMaterials === materials ? ' is-selected' : ''}`} key={materials}>
                    <input type="radio" name="finder-materials" checked={finderMaterials === materials} onChange={() => setFinderMaterials(materials)} data-testid={`input-finder-materials-${materials}`} />
                    <span>{materials === 'ready' ? t.solutionFinder.ready : t.solutionFinder.help}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {finderGoal && finderMaterials && (
              <div className="finder-recommendation" role="status" data-testid="status-finder-recommendation">
                <div><span>{t.solutionFinder.recommendation}</span><strong>
                  {finderGoal === 'leads'
                    ? (language === 'ru' ? 'Лендинг / сайт-визитка' : 'Landing page / business card')
                    : finderGoal === 'company'
                      ? (language === 'ru' ? 'Сайт компании' : 'Company website')
                      : (language === 'ru' ? 'Базовая CRM / учёт заявок' : 'Basic CRM / lead tracking')}
                </strong></div>
                <button className="button button-primary" type="button" onClick={applySolutionFinder} data-testid="button-apply-finder">{t.solutionFinder.apply}<ArrowUpRight size={15} /></button>
              </div>
            )}
          </div>
        </section>

        <section className="section estimator-section" id="cost-estimator" aria-labelledby="estimator-heading">
          <div className="container">
            <p className="section-kicker">{language === 'ru' ? 'КАЛЬКУЛЯТОР СТОИМОСТИ' : 'PROJECT COST CALCULATOR'}</p>
            <ProjectCostEstimator language={language} initialProject={nicheProfile?.project} />
          </div>
        </section>

        <section className="section pricing" id="pricing">
          <div className="container">
            <div className="section-head reveal">
              <div><p className="section-kicker">{t.pricing.kicker}</p><h2>{t.pricing.title}</h2></div>
              <p className="section-intro">{t.pricing.intro}</p>
            </div>
            <div className="pricing-card-groups">
              <div className="pricing-card-group" role="group" aria-label={t.pricing.groups.websites}>
                <p className="pricing-group-label" data-testid="text-pricing-group-websites">{t.pricing.groups.websites}</p>
                <div className="pricing-grid pricing-grid-sites">
                  {t.pricing.plans.slice(0, 3).map(renderPricingCard)}
                </div>
              </div>
              <div className="pricing-card-group" role="group" aria-label={t.pricing.groups.systems}>
                <p className="pricing-group-label" data-testid="text-pricing-group-systems">{t.pricing.groups.systems}</p>
                <div className="pricing-grid pricing-grid-systems">
                  {t.pricing.plans.slice(3).map(renderPricingCard)}
                </div>
              </div>
            </div>
            <div className="pricing-options">
              <div className="pricing-options-copy">
                <h3 id="pricing-options-heading">{t.pricing.extrasTitle}</h3>
                <p>{t.pricing.extrasBody}</p>
              </div>
              <a
                className="button button-secondary pricing-options-action"
                href="#cost-estimator"
                onClick={(event) => {
                  event.preventDefault();
                  document.getElementById('cost-estimator')?.scrollIntoView({
                    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                    block: 'start',
                  });
                }}
                data-testid="link-pricing-estimator"
              >
                {t.pricing.extrasAction} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <div className="pricing-bottom">
              <p className="pricing-guarantee">{t.pricing.guarantee}</p>
              <div className="pricing-notes">
                {t.pricing.notes.map((note) => <p key={note}>{note}</p>)}
              </div>
              <div className="pricing-contact">
                <DynamicContactLink className="button button-primary" channel="max" testId="link-pricing-max">{t.nav.max} <ArrowUpRight size={15} /></DynamicContactLink>
                <a className="button button-secondary" href={`mailto:${EMAIL_ADDRESS}`} data-testid="link-pricing-email">{t.contact.email} <ArrowUpRight size={15} /></a>
                <DynamicContactLink className="pricing-secondary-channel" channel="whatsapp" message={language === 'ru' ? 'Здравствуйте! Хочу сайт' : 'Hello! I’d like a website.'} testId="link-pricing-whatsapp">{t.nav.whatsapp}</DynamicContactLink>
                <TelegramAction
                  label={t.contact.telegram}
                  unavailableLabel={t.contact.telegramUnavailable}
                  testId="link-pricing-telegram"
                />
                <DynamicContactLink className="pricing-phone" channel="phone">{contactPhone}</DynamicContactLink>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills" id="benefits">
          <div className="container">
            <div className="section-head reveal">
              <div><p className="section-kicker">{t.benefits.kicker}</p><h2>{t.benefits.title}</h2></div>
              <p className="section-intro">{t.benefits.intro}</p>
            </div>
            <div className="benefit-bento">
              {t.benefits.cards.map((card, index) => (
                <article className={`benefit-bento-card benefit-bento-card-${index + 1} reveal`} key={card.title} data-testid={`card-benefit-${index + 1}`}>
                  <span className="benefit-bento-index">0{index + 1} / {card.label}</span>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                  {card.comparison && (
                    <div className="benefit-comparison" data-testid="panel-platform-comparison">
                      <div><span>{language === 'ru' ? 'СВОЙ САЙТ' : 'CUSTOM SITE'}</span><strong>{card.comparison.custom}</strong></div>
                      <div><span>{language === 'ru' ? 'КОНСТРУКТОР' : 'BUILDER'}</span><strong>{card.comparison.platform}</strong></div>
                    </div>
                  )}
                </article>
              ))}
            </div>
            <p className="benefit-summary" data-testid="text-benefit-summary">{t.benefits.summary}</p>
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="container">
            <div className="section-head reveal">
              <div><p className="section-kicker">{t.projects.kicker}</p><h2>{t.projects.title}</h2></div>
              <p className="section-intro">{t.projects.intro}</p>
            </div>
            <div className="project-filters" role="group" aria-label={t.projects.filterAria} data-testid="group-project-filters">
              {projectFilters.map(({ id, kind }) => {
                const count = localizedProjects.filter((project) => matchesProjectFilter(project, id)).length;
                return (
                  <button
                    type="button"
                    className={`filter-button${kind === 'stack' ? ' filter-stack' : ''}${activeFilter === id ? ' is-active' : ''}`}
                    aria-pressed={activeFilter === id}
                    onClick={() => setActiveFilter(id)}
                    key={id}
                    data-testid={`filter-projects-${id}`}
                  >
                    {id === 'all' ? `${t.projects.filters[id]} (${count})` : t.projects.filters[id]}
                  </button>
                );
              })}
            </div>
            <p className="filter-status" aria-live="polite" data-testid="status-project-count">
              {visibleProjects.length === localizedProjects.length
                ? t.projects.allCount(visibleProjects.length)
                : t.projects.foundCount(visibleProjects.length)}
            </p>
            <div
              className={`project-grid${visibleProjects.length > projectsPerView ? ' is-carousel' : ''}`}
              ref={projectTrackRef}
              role={visibleProjects.length > projectsPerView ? 'region' : undefined}
              aria-roledescription={visibleProjects.length > projectsPerView ? (language === 'ru' ? 'Карусель' : 'Carousel') : undefined}
              aria-label={visibleProjects.length > projectsPerView ? (language === 'ru' ? 'Кейсы' : 'Cases') : undefined}
              data-testid="project-case-carousel"
            >
              {visibleProjects.map((project, index) => (
                <article
                  className={`project-card project-card-filtered reveal${index % 2 === 1 ? ' reveal-late' : ''}`}
                  key={`${activeFilter}:${project.index}`}
                  role={visibleProjects.length > projectsPerView ? 'group' : undefined}
                  aria-roledescription={visibleProjects.length > projectsPerView ? (language === 'ru' ? 'Слайд' : 'Slide') : undefined}
                  aria-label={visibleProjects.length > projectsPerView ? `${index + 1} ${language === 'ru' ? 'из' : 'of'} ${visibleProjects.length}` : undefined}
                  data-testid={`card-project-${project.index}`}
                >
                  <ProjectVisual project={project} language={language} />
                  <div className="project-body">
                    <div className="project-meta"><span className="project-index">{project.index}</span><span>{project.category}</span></div>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <p className="project-business-benefit" data-testid={`text-project-business-benefit-${project.index}`}><strong>{t.projects.businessBenefitLabel}</strong> {project.businessBenefit}</p>
                    <div className="project-stack" role="list" aria-label={language === 'ru' ? 'Технологии проекта' : 'Project technologies'}>
                      {project.stack.split(' · ').map((technology) => (
                        <span role="listitem" key={technology}>{technology}</span>
                      ))}
                    </div>
                    <div className="project-actions">
                      {project.url && (
                        isDemoUnavailable(readDemoHttpStatus(availability.projectStatuses, project.index, project.title)) ? (
                          <button className="project-link" type="button" onClick={() => openContactWithContext({
                            message: language === 'ru' ? `Здравствуйте! Хочу получить доступ к демо «${project.title}».` : `Hello! I would like access to the “${project.title}” demo.`,
                            contextLabel: `${language === 'ru' ? 'Запрошен доступ к демо' : 'Demo access requested'}: ${project.title}`,
                            selectedProjectName: project.title,
                            sourceSection: 'Портфолио',
                          })} data-testid={`button-project-request-access-${project.index}`}>
                            {language === 'ru' ? 'Запросить доступ к демо' : 'Request demo access'} <ArrowUpRight size={13} />
                          </button>
                        ) : (
                          <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={t.projects.openSiteAria(project.title)} onClick={() => rememberDemo(project.title)} data-testid={`link-project-open-${project.index}`}>
                            {t.projects.openSite} <ArrowUpRight size={13} />
                          </a>
                        )
                      )}
                      <button className="case-open" type="button" onClick={() => openProject(project)} data-testid={`button-project-details-${project.index}`}>
                        {t.projects.analyzeCase} <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {visibleProjects.length > projectsPerView && (
              <div className="project-carousel-controls">
                <div className="project-carousel-arrows" role="group" aria-label={language === 'ru' ? 'Переключение кейсов' : 'Case navigation'}>
                  <button
                    className="project-carousel-arrow"
                    type="button"
                    aria-label={language === 'ru' ? 'Влево' : 'Previous cases'}
                    disabled={projectIndex === 0}
                    onClick={() => scrollToProject(projectIndex - 1)}
                    data-testid="button-project-previous"
                  >
                    <ChevronLeft size={16} aria-hidden="true" /> {language === 'ru' ? 'Влево' : 'Previous'}
                  </button>
                  <button
                    className="project-carousel-arrow"
                    type="button"
                    aria-label={language === 'ru' ? 'Вправо' : 'Next cases'}
                    disabled={projectIndex >= visibleProjects.length - projectsPerView}
                    onClick={() => scrollToProject(projectIndex + 1)}
                    data-testid="button-project-next"
                  >
                    {language === 'ru' ? 'Вправо' : 'Next'} <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>
                <div className="project-carousel-dots" role="group" aria-label={language === 'ru' ? 'Страницы кейсов' : 'Case slides'}>
                  {Array.from({ length: visibleProjects.length - projectsPerView + 1 }, (_, index) => (
                    <button
                      key={index}
                      className={`project-carousel-dot${projectIndex === index ? ' is-active' : ''}`}
                      type="button"
                      aria-label={`${language === 'ru' ? 'Показать кейсы с позиции' : 'Show cases starting at position'} ${index + 1}`}
                      aria-current={projectIndex === index ? 'true' : undefined}
                      onClick={() => scrollToProject(index)}
                      data-testid={`button-project-dot-${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            )}
            <p className="project-secondary-note">{t.projects.note}</p>
          </div>
        </section>

        {selectedProject && (
          <Suspense fallback={null}>
            <ProjectCaseDialog
              project={selectedProject}
              visual={<ProjectVisual project={selectedProject} language={language} />}
              language={language}
              demoAvailable={!isDemoUnavailable(readDemoHttpStatus(availability.projectStatuses, selectedProject.index, selectedProject.title))}
              onOpenDemo={() => rememberDemo(selectedProject.title)}
              onRequestDemoAccess={() => {
                const project = selectedProject;
                setSelectedProject(null);
                window.requestAnimationFrame(() => openContactWithContext({
                  message: language === 'ru'
                    ? `Здравствуйте! Хочу получить доступ к демо «${project.title}».`
                    : `Hello! I would like access to the “${project.title}” demo.`,
                  contextLabel: `${language === 'ru' ? 'Запрошен доступ к демо' : 'Demo access requested'}: ${project.title}`,
                  selectedProjectName: project.title,
                  sourceSection: 'Портфолио · карточка проекта',
                }));
              }}
              onOpenChange={(open) => { if (!open) setSelectedProject(null); }}
              onWantSimilar={() => {
                const project = selectedProject;
                if (!project) return;
                setSelectedProject(null);
                window.requestAnimationFrame(() => openContactWithContext({
                  message: language === 'ru'
                    ? `Здравствуйте! Хочу обсудить адаптацию проекта «${project.title}» под мой бизнес.`
                    : `Hello! I would like to discuss adapting “${project.title}” for my business.`,
                  contextLabel: `${language === 'ru' ? 'Выбран проект' : 'Selected project'}: ${project.title}`,
                  selectedProjectName: project.title,
                  sourceSection: 'Портфолио · карточка проекта',
                }));
              }}
            />
          </Suspense>
        )}

        <section className="section calculator-promo" aria-labelledby="calculator-promo-title">
          <div className="container">
            <div className="calculator-promo-panel">
              <div>
                <p className="section-kicker">{language === 'ru' ? 'ИНТЕРАКТИВНЫЕ ИНСТРУМЕНТЫ' : 'INTERACTIVE TOOLS'}</p>
                <h2 id="calculator-promo-title">
                  {language === 'ru'
                    ? 'Интерактивные калькуляторы для роста заявок'
                    : 'Interactive calculators that turn visitors into inquiries'}
                </h2>
              </div>
              <a href={hrefFor(language === 'en' ? '/en/calculators/' : '/calculators/')} data-testid="link-projects-calculators">
                {language === 'ru' ? 'Протестировать 6 готовых модулей' : 'Test six ready-made modules'}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="container about-grid">
            <div className="about-lead reveal">
              <p className="section-kicker">{t.about.kicker}</p>
              <h2>{t.about.title}</h2>
              <div className="location-tag"><span className="location-mark" /> {t.about.location}</div>
            </div>
            <div className="about-copy reveal reveal-late">
              <div className="about-profile">
                <div className="about-identity">
                  <img
                    className="about-portrait"
                    src={`${import.meta.env.BASE_URL}vladislav-bulov-portrait.webp`}
                    srcSet={`${import.meta.env.BASE_URL}vladislav-bulov-portrait-360.webp 360w, ${import.meta.env.BASE_URL}vladislav-bulov-portrait.webp 720w`}
                    sizes="(max-width: 680px) 148px, 200px"
                    alt={t.about.avatarAlt}
                    width="720"
                    height="720"
                    loading="lazy"
                    decoding="async"
                    data-testid="img-about-portrait"
                  />
                  <p className="about-name">{t.about.name}</p>
                </div>
                <p>{t.about.description}</p>
              </div>
              <p className="about-local-presence" data-testid="text-about-local-presence">{t.about.localPresence}</p>
              <div className="about-tech">
                <div className="about-tech-heading">
                  <h3 id="about-tech-heading">{t.about.techTitle}</h3>
                  <button
                    className={`disclosure-toggle${technologiesOpen ? ' is-open' : ''}`}
                    type="button"
                    aria-expanded={technologiesOpen}
                    aria-controls="about-tech-panel"
                    aria-label={language === 'ru' ? (technologiesOpen ? 'Свернуть технологии и подход' : 'Показать технологии и подход') : (technologiesOpen ? 'Collapse technologies and approach' : 'Show technologies and approach')}
                    onClick={() => setTechnologiesOpen((open) => !open)}
                    data-testid="button-about-tech-disclosure"
                  >
                    <ChevronRight size={17} aria-hidden="true" />
                  </button>
                </div>
                <div className={`disclosure-panel${technologiesOpen ? ' is-open' : ''}`} id="about-tech-panel" aria-hidden={!technologiesOpen}>
                  <div className="disclosure-panel-inner">
                    <p>{t.about.techDescription}</p>
                     <div className="about-tech-groups">
                       {t.about.techGroups.map(({ label, items }) => (
                         <div className="about-tech-group" key={label}>
                           <span className="about-tech-group-label">{label}</span>
                           <ul className="about-tech-list" aria-label={label}>
                             {items.map((technology) => <li key={technology}>{technology}</li>)}
                           </ul>
                         </div>
                       ))}
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <EngineeringAuditForm language={language} />
        <RussianTrustSections language={language} />

        <section className="section contact" id="contact">
          <div className="container">
            <div className="contact-panel reveal">
              <div className="contact-copy">
                <p className="section-kicker">{t.contact.kicker}</p>
                <p className="contact-name">{t.about.name}</p>
                <h2>{t.contact.title}</h2>
                <p>{t.contact.intro} {contactPhone}.</p>
              </div>
              <div className="contact-side">
                <div className="contact-actions">
                  <DynamicContactLink className="button button-primary" channel="max" ariaLabel={t.contact.maxAria} testId="link-contact-max">
                    {t.nav.max} <ArrowUpRight size={15} />
                  </DynamicContactLink>
                  <a className="button button-secondary" href={`mailto:${EMAIL_ADDRESS}`} data-testid="link-contact-email-primary">
                    {t.contact.email} <ArrowUpRight size={15} />
                  </a>
                  <div className="contact-secondary-actions">
                    {TELEGRAM_ENABLED
                      ? <DynamicContactLink className="contact-secondary-link" channel="telegram" testId="link-contact-telegram">{t.contact.telegram}</DynamicContactLink>
                      : <span className="contact-secondary-link" aria-disabled="true">{t.contact.telegramUnavailable}</span>}
                    <DynamicContactLink className="contact-secondary-link" channel="whatsapp" message={language === 'ru' ? 'Здравствуйте! Хочу сайт' : 'Hello! I’d like a website.'} testId="link-contact-whatsapp">{t.nav.whatsapp}</DynamicContactLink>
                  </div>
                </div>
                <LeadStatusTracker language={language} />
                <p className="contact-number">{language === 'en' ? 'Phone:' : 'Телефон:'} <DynamicContactLink channel="phone">{contactPhone}</DynamicContactLink></p>
                <p className="contact-honesty">{t.contact.honesty}</p>
              </div>
              <div className="contact-form-wrap is-open" data-testid="contact-form-wrap">
                <div className="contact-form-heading">
                    <span className="form-index">{t.contact.formKicker}</span>
                    <h3>{t.contact.formTitle}</h3>
                    <p>{t.contact.formIntro}</p>
                </div>
                <div className="contact-form-panel">
                    <ContactForm language={language} />
                </div>
              </div>
            </div>
          </div>
        </section>
        {conceptPreview && (
          <Dialog open onOpenChange={(open) => { if (!open) setConceptPreview(null); }}>
            <DialogContent
              className="concept-preview-dialog"
              closeLabel={language === 'ru' ? 'Закрыть просмотр концепта' : 'Close concept preview'}
              data-testid="dialog-concept-preview"
            >
              <DialogHeader className="project-dialog-header">
                <p className="section-kicker">{language === 'ru' ? 'КОНЦЕПТ САЙТА' : 'WEBSITE CONCEPT'}</p>
                <DialogTitle className="project-dialog-title">{conceptPreview.title}</DialogTitle>
                <DialogDescription className="project-dialog-description">{conceptPreview.description}</DialogDescription>
              </DialogHeader>
              <img className="concept-preview-dialog-image" src={conceptPreview.image} alt={conceptPreview.imageAlt} />
            </DialogContent>
          </Dialog>
        )}
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="footer-brand" href="#top"><span className="brand-mark"><Braces size={15} /></span><span>{t.footer.brand}</span></a>
          <a className="footer-github" href="https://github.com/vc1797309-png" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="footer-calculators" href={hrefFor(language === 'en' ? '/en/calculators/' : '/calculators/')} data-testid="link-footer-calculators">{t.nav.calculators}</a>
          <div className="footer-contact-links" aria-label={language === 'ru' ? 'Контакты' : 'Contact links'}>
            <DynamicContactLink className="footer-primary-contact" channel="max">{t.nav.max}</DynamicContactLink>
            <a className="footer-primary-contact" href={`mailto:${EMAIL_ADDRESS}`}>{t.contact.email}</a>
            <DynamicContactLink channel="whatsapp" message={language === 'ru' ? 'Здравствуйте! Хочу сайт' : 'Hello! I’d like a website.'}>{t.nav.whatsapp}</DynamicContactLink>
            {TELEGRAM_ENABLED
              ? <DynamicContactLink channel="telegram">{t.contact.telegram}</DynamicContactLink>
              : <span aria-disabled="true">{t.contact.telegramUnavailable}</span>}
            <DynamicContactLink channel="phone">{contactPhone}</DynamicContactLink>
          </div>
          <a
            className="footer-metrika"
            href="https://metrika.yandex.ru/stat/?id=115118161&amp;from=informer"
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label={language === 'en' ? 'Open Yandex Metrica statistics' : 'Открыть статистику Яндекс.Метрики'}
          >
            <span className="footer-metrika-label" aria-hidden="true">
              {language === 'en' ? 'Yandex Metrica' : 'Яндекс.Метрика'}
            </span>
          </a>
          <span className="footer-note">{t.footer.note}</span>
          <a className="back-top" href="#top" aria-label={t.footer.backTopAria}>{t.footer.backTop} <ArrowUp size={14} /></a>
        </div>
      </footer>

      {showFloatingEstimate && (
        <aside className={`floating-estimate${estimateExpanded ? ' is-expanded' : ''}`} aria-label={t.floatingEstimate.label} data-testid="panel-floating-estimate">
          <button className="floating-estimate-toggle" type="button" aria-expanded={estimateExpanded} onClick={() => setEstimateExpanded((expanded) => !expanded)} data-testid="button-toggle-floating-estimate">
            <span><i aria-hidden="true">EST.</i>{t.floatingEstimate.label}</span>
            <span>{estimateExpanded ? t.floatingEstimate.collapse : t.floatingEstimate.expand}</span>
          </button>
          <div className="floating-estimate-compact" data-testid="text-floating-estimate-summary">
            <span>{estimateProjectNames[estimateSummary.project]}</span>
            <strong>{new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-US').format(estimateSummary.totalPrice)} ₽</strong>
            <span>{estimateSummary.minDays}–{estimateSummary.maxDays} {language === 'ru' ? 'раб. дн.' : 'business days'}</span>
          </div>
          {estimateExpanded && (
            <div className="floating-estimate-content">
              <p><span>{t.floatingEstimate.project}</span><strong>{estimateProjectNames[estimateSummary.project]}</strong></p>
              <p><span>{t.floatingEstimate.total}</span><strong>{new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-US').format(estimateSummary.totalPrice)} ₽</strong></p>
              <p><span>{t.floatingEstimate.days}</span><strong>{estimateSummary.minDays}–{estimateSummary.maxDays} {language === 'ru' ? 'дн.' : 'days'}</strong></p>
              <button type="button" className="button button-primary floating-estimate-cta" onClick={requestEstimateDiscussion} data-testid="button-floating-estimate-contact">{t.floatingEstimate.contact}<ArrowUpRight size={14} aria-hidden="true" /></button>
            </div>
          )}
        </aside>
      )}
      <a
        className={`mobile-contact-cta button button-primary${showMobileCta ? ' is-visible' : ''}`}
        href="#contact"
        aria-hidden={!showMobileCta}
        tabIndex={showMobileCta ? 0 : -1}
        data-testid="link-mobile-contact-cta"
      >
        {t.contact.title} <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <Toaster position="top-center" theme={theme} />
    </div>
  );
}

async function submitCalculatorInquiry(values: InquiryValues): Promise<LeadSubmissionResult> {
  if (!values.name.trim() || !values.email.trim() || !values.consent) {
    throw new Error('The inquiry form is incomplete.');
  }
  return submitLead({
    source: 'calculator',
    language: values.language,
    sourceSection: 'Калькулятор стоимости',
    name: values.name.trim(),
    email: values.email.trim(),
    contact: values.email.trim(),
    preferredMethod: 'email',
    message: values.summary,
    privacyConsent: values.consent,
    company_site: values.company_site,
    calculatorData: values.calculatorData,
  });
}

async function downloadCalculatorPdf(snapshot: EstimateSnapshot) {
  const { downloadEstimatePdf } = await import('./lib/calculator-pdf');
  await downloadEstimatePdf(snapshot);
}

function App({ initialLanguage }: { initialLanguage?: Language } = {}) {
  const route = typeof window === 'undefined' ? null : getCalculatorRoute(window.location.pathname);
  const calculatorSeo = route ? getCalculatorSeo(route.language, route.slug) : null;
  useEffect(() => {
    try {
      captureCampaignAttribution(window.sessionStorage, window.location.search);
      if (route?.slug) {
        trackViewedDemo(window.sessionStorage, `Калькулятор: ${route.slug}`);
      }
    } catch {
      // The site remains usable if the browser blocks session storage.
    }
  }, [route?.slug]);
  useEffect(() => {
    if (!route || !calculatorSeo) return;
    document.documentElement.lang = route.language;
    document.title = calculatorSeo.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = calculatorSeo.description;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = calculatorSeo.title;
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = calculatorSeo.description;
    const twitterTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.content = calculatorSeo.title;
    const twitterDescription = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.content = calculatorSeo.description;
  }, [route?.language, calculatorSeo?.title, calculatorSeo?.description]);
  if (!route) return <PortfolioHome initialLanguage={initialLanguage} />;

  const language = route.language ?? initialLanguage ?? 'ru';
  const pageHrefFor = (path: string) => hrefForCalculatorPage(path, route.routePath);
  const lastSegment = typeof window === 'undefined'
    ? ''
    : window.location.pathname.split('/').filter(Boolean).at(-1) ?? '';
  const isUnknownSlug = lastSegment !== 'calculators' && lastSegment !== 'en' && route.slug === undefined;
  const page = (
    <Suspense fallback={<CalculatorRouteFallback language={language} />}>
      {route.slug ? (
        <CalculatorToolPage
          language={language}
          slug={route.slug}
          hrefFor={pageHrefFor}
          onInquiry={submitCalculatorInquiry}
          onDownloadPdf={downloadCalculatorPdf}
        />
      ) : isUnknownSlug ? (
        <main className="calc-page">
          <div className="calc-shell">
            <p className="calc-eyebrow">{language === 'ru' ? '404 · калькулятор не найден' : '404 · calculator not found'}</p>
            <h1 className="calc-heading">{language === 'ru' ? 'Такого калькулятора пока нет' : 'This calculator is not available'}</h1>
            <a className="calc-button" href={pageHrefFor(language === 'en' ? '/en/calculators/' : '/calculators/')}>
              {language === 'ru' ? 'Вернуться к каталогу' : 'Back to calculators'}
            </a>
          </div>
        </main>
      ) : (
        <CalculatorCatalogPage language={language} hrefFor={pageHrefFor} />
      )}
    </Suspense>
  );

  return <CalculatorAppShell language={language} routePath={route.routePath} hrefFor={pageHrefFor}>{page}</CalculatorAppShell>;
}

export default App;
