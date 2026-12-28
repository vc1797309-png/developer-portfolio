import { lazy, Suspense, useEffect, useRef, useState, type KeyboardEvent } from 'react';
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
  Mail,
  MessageCircle,
  Menu,
  Moon,
  Monitor,
  PackageCheck,
  Phone,
  Ruler,
  Route,
  ScanLine,
  Send,
  Server,
  Smartphone,
  Sun,
  Workflow,
  X,
} from 'lucide-react';
import { EMAIL_ADDRESS, MAX_URL, TELEGRAM_URL, createEmailDraftUrl } from './lib/contact-links';
import { portfolioCopy, type Language } from './lib/portfolio-copy';
import { getBvOsAvailability, submitLead, type LeadSubmissionResult } from './lib/lead-client';
import { Toaster, toast } from 'sonner';
import ContactForm from './components/contact-form';
import MaxDraftLink from './components/max-draft-link';
import RussianTrustSections from './components/russian-trust-sections';
import B2BConcepts from './components/b2b-concepts';
import ProjectCostEstimator from './components/project-cost-estimator';
import BusinessSavings from './components/business-savings';
import { CalculatorAppShell, CalculatorRouteFallback } from './components/calculators/CalculatorAppShell';
import { hrefFor, getCalculatorRoute } from './lib/calculator-routes';
import { getCalculatorSeo } from './lib/calculator-seo';
import { PROJECT_ESTIMATE_SELECT_EVENT, type ProjectType } from './lib/project-cost-estimate';
import type { EstimateSnapshot, InquiryValues } from './components/calculators/CalculatorToolPage';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './components/ui/dialog';
import './portfolio.css';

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
  const url = TELEGRAM_URL.trim();
  const actionClassName = `button button-secondary telegram-action${className ? ` ${className}` : ''}`;
  if (!url) {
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
    <a
      className={actionClassName}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={testId}
    >
      {label} <ArrowUpRight size={15} />
    </a>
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
  { id: 'sites', kind: 'category' },
  { id: 'react', kind: 'stack' },
  { id: 'nextjs', kind: 'stack' },
  { id: 'typescript', kind: 'stack' },
  { id: 'html-css', kind: 'stack' },
  { id: 'javascript', kind: 'stack' },
] as const;

type ProjectFilter = (typeof projectFilters)[number]['id'];

function matchesProjectFilter(project: Project, filter: ProjectFilter) {
  switch (filter) {
    case 'all':
      return true;
    case 'sites':
      return project.category.startsWith('Сайт') || project.category.startsWith('Website');
    case 'react':
      return project.stack.split(' · ').some((technology) => technology === 'React' || technology === 'React Native');
    case 'nextjs':
      return project.stack.split(' · ').includes('Next.js');
    case 'typescript':
      return project.stack.split(' · ').includes('TypeScript');
    case 'html-css':
      return project.stack.includes('HTML') && project.stack.includes('CSS');
    case 'javascript':
      return project.stack.split(' · ').includes('JavaScript');
    default:
      return false;
  }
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
        <span className="visual-caption"><ScanLine size={12} /> {portfolioCopy[language].projects.screenshotCaption}</span>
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
  const t = portfolioCopy[language];
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectIndex, setProjectIndex] = useState(0);
  const [projectsPerView, setProjectsPerView] = useState(3);
  const [conceptIndex, setConceptIndex] = useState(0);
  const [conceptsPerView, setConceptsPerView] = useState(3);
  const [showAllConcepts, setShowAllConcepts] = useState(false);
  const [showMobileCta, setShowMobileCta] = useState(false);
  const [technologiesOpen, setTechnologiesOpen] = useState(false);
  const [activeHeroPreviewTab, setActiveHeroPreviewTab] = useState<HeroPreviewTabId>('crm');
  const [availability, setAvailability] = useState<{ isAvailable: boolean; nextWindowText: string; freeSlots: number } | null>(null);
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
  const whatsappUrl = `https://wa.me/79955152981?text=${encodeURIComponent(language === 'ru' ? 'Здравствуйте! Хочу сайт' : 'Hello! I’d like a website.')}`;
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
      .then((result) => { if (active) setAvailability(result); })
      .catch(() => {
        // The availability badge keeps a neutral fallback if BV OS is not configured.
      });
    return () => { active = false; };
  }, []);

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
      const contactInView = !!contactBounds && contactBounds.top < window.innerHeight && contactBounds.bottom > 0;
      setShowMobileCta(window.scrollY > 400 && !contactInView);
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
  const openProject = (project: Project) => setSelectedProject(project);

  return (
    <div className={`portfolio${showMobileCta ? ' has-mobile-cta' : ''}`} id="top" data-theme={theme}>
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
            <a href="#business-concepts" onClick={closeMenu}>{t.nav.projects}</a>
            <a href="#b2b-concepts" onClick={closeMenu}>{t.nav.crm}</a>
            <a href="#cost-estimator" onClick={closeMenu}>{t.nav.calculator}</a>
            <a href="#pricing" onClick={closeMenu}>{t.nav.pricing}</a>
            <a href="#contact" onClick={closeMenu}>{t.nav.contact}</a>
            <div className="nav-contact-actions">
              <a className="button button-primary nav-max" href={MAX_URL} target="_blank" rel="noopener noreferrer" onClick={closeMenu} data-testid="link-header-max">
                {t.nav.max} <ArrowUpRight size={15} />
              </a>
              <a className="button button-secondary nav-email" href={`mailto:${EMAIL_ADDRESS}`} onClick={closeMenu} data-testid="link-header-email">
                {t.contact.email} <ArrowUpRight size={15} />
              </a>
              <TelegramAction
                label={t.contact.telegram}
                unavailableLabel={t.contact.telegramUnavailable}
                testId="link-header-telegram"
                className="nav-telegram nav-secondary-channel"
              />
              <a className="nav-secondary-channel nav-whatsapp" href="https://wa.me/79955152981" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>{t.nav.whatsapp}</a>
              <a className="nav-phone" href="tel:+79955152981" onClick={closeMenu} aria-label={`${language === 'ru' ? 'Позвонить' : 'Call'} ${contactPhone}`} data-testid="link-header-phone">
                {contactPhone}
              </a>
            </div>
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
            <a className="header-quick-contact header-quick-priority" href={MAX_URL} target="_blank" rel="noopener noreferrer" aria-label={t.nav.max} data-testid="link-header-max-quick"><MessageCircle size={17} aria-hidden="true" /></a>
            <a className="header-quick-contact header-quick-priority" href={`mailto:${EMAIL_ADDRESS}`} aria-label={t.contact.email} data-testid="link-header-email-quick"><Mail size={17} aria-hidden="true" /></a>
            {TELEGRAM_URL.trim()
              ? <a className="header-quick-contact header-quick-secondary" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label={t.contact.telegram} data-testid="link-header-telegram-quick"><Send size={17} aria-hidden="true" /></a>
              : <button className="header-quick-contact header-quick-secondary" type="button" disabled aria-label={t.contact.telegramUnavailable}><Send size={17} aria-hidden="true" /></button>}
            <a className="header-quick-contact header-quick-secondary" href="tel:+79955152981" aria-label={`${language === 'ru' ? 'Позвонить' : 'Call'} ${contactPhone}`} data-testid="link-header-phone-quick"><Phone size={17} aria-hidden="true" /></a>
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
                className={`hero-availability${availability?.isAvailable ? ' is-available' : ''}`}
                aria-live="polite"
                data-testid="status-availability"
              >
                {availability?.isAvailable
                  ? `${availability.nextWindowText} · ${availability.freeSlots} ${language === 'ru' ? 'свободных слотов' : 'open slots'}`
                  : availability
                    ? (language === 'ru' ? 'Запись на следующую неделю' : 'Booking for next week')
                    : (language === 'ru' ? 'Напишите, чтобы обсудить сроки' : 'Message me to discuss timing')}
              </p>
              <h1>
                {t.hero.title.split(/(3–25)/g).map((part, index) =>
                  part === '3–25'
                    ? <span className="hero-duration-range" key={index}>{part}</span>
                    : part
                )}{' '}
                <span><span className="hero-key-accent">{t.hero.titleAccentLead}</span>{t.hero.titleAccent}</span>
              </h1>
              <p className="hero-copy">{t.hero.description}</p>
              <div className="hero-actions">
                <a className="button button-primary hero-primary" href="#cost-estimator" data-testid="link-hero-calculator">{t.hero.calculateCta} <ArrowUpRight size={16} /></a>
                <a className="button button-secondary" href="#b2b-concepts" data-testid="link-hero-crm-demo">{t.hero.crmDemoCta} <ArrowUpRight size={16} /></a>
              </div>
              <div className="hero-contact-actions" aria-label={language === 'ru' ? 'Связаться' : 'Contact'}>
                <a className="button button-primary" href={MAX_URL} target="_blank" rel="noopener noreferrer" data-testid="link-hero-max">{t.nav.max} <ArrowUpRight size={15} /></a>
                <a className="button button-secondary" href={`mailto:${EMAIL_ADDRESS}`} data-testid="link-hero-email">{t.contact.email} <ArrowUpRight size={15} /></a>
              </div>
              <div className="hero-secondary-channels">
                <TelegramAction label={t.contact.telegram} unavailableLabel={t.contact.telegramUnavailable} testId="link-hero-telegram" />
                <a href="https://wa.me/79955152981" target="_blank" rel="noopener noreferrer" data-testid="link-hero-whatsapp">{t.nav.whatsapp}</a>
              </div>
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
                    <img
                      className="hero-preview-image"
                      src={heroPreviewContent.image}
                      srcSet={activeHeroPreviewTab === 'crm'
                        ? undefined
                        : getResponsiveWebpSrcSet(heroPreviewContent.image, 1440)}
                      sizes="(max-width: 900px) calc(100vw - 72px), 44vw"
                      alt={heroPreviewContent.alt}
                      width="1440"
                      height="900"
                      fetchPriority="high"
                      data-testid={`img-hero-preview-${activeHeroPreviewTab}`}
                    />
                  </div>
                  <figcaption className="hero-preview-details">
                    {activeHeroPreviewTab === 'crm' ? (
                      <>
                        <span className="hero-preview-badge">
                          <Check size={14} aria-hidden="true" />
                          {language === 'ru' ? 'Живое демо в облаке' : 'Live cloud demo'}
                        </span>
                        <a
                          className="hero-preview-cta"
                          href={deliveryDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => toast.info(language === 'ru'
                            ? 'Запускаем облачный стенд в Google Cloud (первый старт занимает 3–5 секунд)...'
                            : 'Starting the Google Cloud demo (the first start takes 3–5 seconds)...')}
                          data-testid="link-hero-preview-live-demo"
                        >
                          {language === 'ru' ? 'Открыть живое демо →' : 'Open live demo →'}
                        </a>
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
              {localizedConcepts.map(({ id, title, description, image, imageAlt, url, contactMessage }, index) => (
                <article className="business-concept-card reveal" key={id} role="group" aria-roledescription={language === 'ru' ? 'Слайд' : 'Slide'} aria-label={`${index + 1} ${language === 'ru' ? 'из' : 'of'} ${localizedConcepts.length}`} data-testid={`card-business-concept-${id}`}>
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
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <div className="concept-actions">
                      {url ? (
                      <a
                        className="button button-secondary concept-live-link"
                        href={url}
                        target={url.includes('.vercel.app') ? '_self' : '_blank'}
                        rel={url.includes('.vercel.app') ? undefined : 'noopener noreferrer'}
                        data-testid={`link-live-concept-${id}`}
                      >
                        {t.concepts.openSite} <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                      ) : (
                        <button
                          className="button button-secondary concept-live-link"
                          type="button"
                          aria-haspopup="dialog"
                          onClick={() => setConceptPreview({ title, description, image, imageAlt })}
                          data-testid={`link-live-concept-${id}`}
                        >
                          {t.concepts.previewConcept} <ArrowUpRight size={15} aria-hidden="true" />
                        </button>
                      )}
                      <MaxDraftLink
                        className="button button-primary concept-cta"
                        message={contactMessage ?? t.concepts.whatsappMessage(title)}
                        language={language}
                        data-testid={`link-business-concept-${id}`}
                      >
                        {language === 'ru' ? t.nav.max : t.nav.max} <ArrowUpRight size={15} />
                      </MaxDraftLink>
                    </div>
                  </div>
                </article>
              ))}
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

        <B2BConcepts language={language} />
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
              {t.process.steps.map(({ title, text, detail }, index) => {
                const number = `0${index + 1}`;
                const Icon = workflowIcons[index];
                return (
                <article className={`process-step reveal${index > 1 ? ' reveal-late' : ''}`} key={number}>
                  <div className="step-top"><span>{number}</span><Icon size={19} strokeWidth={1.6} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {detail && <p className="process-step-note">{detail}</p>}
                  {index < t.process.steps.length - 1 && <ChevronRight className="step-next" size={17} aria-hidden="true" />}
                </article>
              );})}
            </div>
            <div className="process-caption"><Workflow size={16} /><span>{t.process.caption}</span></div>
          </div>
        </section>

        <section className="section estimator-section" id="cost-estimator" aria-labelledby="estimator-heading">
          <div className="container">
            <p className="section-kicker">{language === 'ru' ? 'КАЛЬКУЛЯТОР СТОИМОСТИ' : 'PROJECT COST CALCULATOR'}</p>
            <ProjectCostEstimator language={language} />
          </div>
        </section>

        <section className="section pricing" id="pricing">
          <div className="container">
            <div className="section-head reveal">
              <div><p className="section-kicker">{t.pricing.kicker}</p><h2>{t.pricing.title}</h2></div>
              <p className="section-intro">{t.pricing.intro}</p>
            </div>
            <div className="pricing-grid">
              {t.pricing.plans.map((plan) => (
                <article className={`price-card${plan.id === 'company' || plan.id === 'crm-basic' ? ' price-featured' : ''}${plan.id.startsWith('crm-') ? ' price-crm' : ''} reveal${plan.id === 'company' || plan.id === 'crm-basic' ? ' reveal-late' : ''}`} key={plan.id}>
                  <span className="price-number">{plan.kicker}</span>
                  <h3>{plan.title}</h3>
                  <p className="price-amount">{plan.price}</p>
                  <ul className="price-features">
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <Check size={14} aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="price-term">{plan.term}</p>
                  <MaxDraftLink
                    className="button button-primary price-select"
                    message={pricingMessage(plan, language)}
                    language={language}
                    testId={`link-price-select-${plan.id}`}
                  >
                    {t.nav.max} <ArrowUpRight size={15} />
                  </MaxDraftLink>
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
              ))}
            </div>
            <div className="pricing-options">
              <h3 id="pricing-options-heading">{t.pricing.extrasTitle}</h3>
              <div className="pricing-options-grid">
                {t.pricing.extras.map(({ title, items }) => (
                  <section className="pricing-extra-group" key={title} aria-label={title}>
                    <h4>{title}</h4>
                    <ul className="pricing-extra-list">
                      {items.map((feature) => (
                        <li key={feature}>
                          <Check size={14} aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
              <p>{t.pricing.extrasNote}</p>
            </div>
            <div className="pricing-bottom">
              <p className="pricing-guarantee">{t.pricing.guarantee}</p>
              <div className="pricing-notes">
                {t.pricing.notes.map((note) => <p key={note}>{note}</p>)}
              </div>
              <div className="pricing-contact">
                <a className="button button-primary" href={MAX_URL} target="_blank" rel="noopener noreferrer" data-testid="link-pricing-max">{t.nav.max} <ArrowUpRight size={15} /></a>
                <a className="button button-secondary" href={`mailto:${EMAIL_ADDRESS}`} data-testid="link-pricing-email">{t.contact.email} <ArrowUpRight size={15} /></a>
                <a className="pricing-secondary-channel" href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-testid="link-pricing-whatsapp">{t.nav.whatsapp}</a>
                <TelegramAction
                  label={t.contact.telegram}
                  unavailableLabel={t.contact.telegramUnavailable}
                  testId="link-pricing-telegram"
                />
                <a className="pricing-phone" href="tel:+79955152981">{contactPhone}</a>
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
            <div className="benefit-list reveal">
              {t.benefits.items.map((benefit, index) => (
                <div className="benefit-item" key={benefit} data-testid={`text-benefit-${index + 1}`}><span className="benefit-check"><Check size={16} /></span><p>{benefit}</p></div>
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
                    {t.projects.filters[id]}{id === 'all' && <span>{count}</span>}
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
                  className={`project-card reveal${index % 2 === 1 ? ' reveal-late' : ''}`}
                  key={project.index}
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
                    <div className="project-state"><span className="state-dot" />{project.state}</div>
                    <div className="project-stack" role="list" aria-label={language === 'ru' ? 'Технологии проекта' : 'Project technologies'}>
                      {project.stack.split(' · ').map((technology) => (
                        <span role="listitem" key={technology}>{technology}</span>
                      ))}
                    </div>
                    {project.url && (
                      <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={t.projects.openSiteAria(project.title)}>
                        {t.projects.openSite} <ArrowUpRight size={13} />
                      </a>
                    )}
                    <button className="case-open" type="button" onClick={() => openProject(project)} data-testid={`button-project-details-${project.index}`}>
                      {t.projects.analyzeCase} <ChevronRight size={14} />
                    </button>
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
              onOpenChange={(open) => { if (!open) setSelectedProject(null); }}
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
                  <a className="button button-primary" href={MAX_URL} target="_blank" rel="noopener noreferrer" aria-label={t.contact.maxAria} data-testid="link-contact-max">
                    {t.nav.max} <ArrowUpRight size={15} />
                  </a>
                  <a className="button button-secondary" href={`mailto:${EMAIL_ADDRESS}`} data-testid="link-contact-email-primary">
                    {t.contact.email} <ArrowUpRight size={15} />
                  </a>
                  <div className="contact-secondary-actions">
                    {TELEGRAM_URL.trim()
                      ? <a className="contact-secondary-link" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" data-testid="link-contact-telegram">{t.contact.telegram}</a>
                      : <span className="contact-secondary-link" aria-disabled="true">{t.contact.telegramUnavailable}</span>}
                    <a className="contact-secondary-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-testid="link-contact-whatsapp">{t.nav.whatsapp}</a>
                  </div>
                </div>
                <p className="contact-number">{language === 'en' ? 'Phone:' : 'Телефон:'} <a href="tel:+79955152981">{contactPhone}</a></p>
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
            <a className="footer-primary-contact" href={MAX_URL} target="_blank" rel="noopener noreferrer">{t.nav.max}</a>
            <a className="footer-primary-contact" href={`mailto:${EMAIL_ADDRESS}`}>{t.contact.email}</a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">{t.nav.whatsapp}</a>
            {TELEGRAM_URL.trim()
              ? <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">{t.contact.telegram}</a>
              : <span aria-disabled="true">{t.contact.telegramUnavailable}</span>}
            <a href="tel:+79955152981">{contactPhone}</a>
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
    sourceSection: 'Калькулятор стоимости',
    name: values.name.trim(),
    email: values.email.trim(),
    contact: values.email.trim(),
    preferredMethod: 'email',
    message: values.summary,
    privacyConsent: values.consent,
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
          hrefFor={hrefFor}
          onInquiry={submitCalculatorInquiry}
          onDownloadPdf={downloadCalculatorPdf}
        />
      ) : isUnknownSlug ? (
        <main className="calc-page">
          <div className="calc-shell">
            <p className="calc-eyebrow">{language === 'ru' ? '404 · калькулятор не найден' : '404 · calculator not found'}</p>
            <h1 className="calc-heading">{language === 'ru' ? 'Такого калькулятора пока нет' : 'This calculator is not available'}</h1>
            <a className="calc-button" href={hrefFor(language === 'en' ? '/en/calculators/' : '/calculators/')}>
              {language === 'ru' ? 'Вернуться к каталогу' : 'Back to calculators'}
            </a>
          </div>
        </main>
      ) : (
        <CalculatorCatalogPage language={language} hrefFor={hrefFor} />
      )}
    </Suspense>
  );

  return <CalculatorAppShell language={language} routePath={route.routePath}>{page}</CalculatorAppShell>;
}

export default App;
