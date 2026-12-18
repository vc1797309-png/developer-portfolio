import { lazy, Suspense, useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Bike,
  Braces,
  Check,
  ChevronRight,
  Leaf,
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
import {
  calculateEstimate,
  estimateOptions,
  siteTypes,
  type EstimateOptionId,
  type SiteTypeId,
} from './lib/estimate';
import { MAX_URL, TELEGRAM_URL } from './lib/contact-links';
import { portfolioCopy, type Language } from './lib/portfolio-copy';
import ContactForm from './components/contact-form';
import RussianTrustSections from './components/russian-trust-sections';
import './portfolio.css';

const ProjectCaseDialog = lazy(() => import('./components/project-case-dialog'));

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

const contactPhone = '+7 995 515 2981';
const workflowIcons = [ScanLine, Braces, Monitor, Check] as const;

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

const businessConcepts = [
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
    id: 'coffee-shop',
    image: `${import.meta.env.BASE_URL}concept-coffee-shop-preview.webp`,
    url: 'http://kofeinya.developer-omsk.ru/',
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
    id: 'lyumen-photo-studio',
    image: `${import.meta.env.BASE_URL}concept-lyumen-photo-studio.webp`,
    url: 'http://fotostudio.developer-omsk.ru',
  },
  {
    id: 'hlebny-omsk',
    image: `${import.meta.env.BASE_URL}concept-hlebny-omsk.webp`,
    url: 'http://hleb.chvlad0w.beget.tech/',
  },
  {
    id: 'velodvizh-omsk',
    image: `${import.meta.env.BASE_URL}concept-velodvizh-omsk.webp`,
    url: 'http://velodvizh.developer-omsk.ru',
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

function formatPrice(price: number, language: Language) {
  const formatted = price.toLocaleString(language === 'ru' ? 'ru-RU' : 'en-US');
  return language === 'ru' ? `${formatted} ₽` : `RUB ${formatted}`;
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

function App({ initialLanguage }: { initialLanguage?: Language } = {}) {
  const [language] = useState<Language>(() => initialLanguage ?? detectLanguageFromPath());
  const t = portfolioCopy[language];
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [metrikaImageFailed, setMetrikaImageFailed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [siteType, setSiteType] = useState<SiteTypeId | ''>('');
  const [selectedOptions, setSelectedOptions] = useState<EstimateOptionId[]>([]);
  const localizedProjects = projects.map((project) => ({
    ...project,
    ...t.projects.items[project.index],
  }));
  const visibleProjects = localizedProjects.filter((project) => matchesProjectFilter(project, activeFilter));
  const localizedSiteTypes = siteTypes.map((plan) => ({
    ...plan,
    ...t.calculator.plans[plan.id],
  }));
  const localizedOptions = estimateOptions.map((option) => ({
    ...option,
    label: t.calculator.addOnLabels[option.id],
  }));
  const selectedSiteType = localizedSiteTypes.find((item) => item.id === siteType);
  const selectedOptionLabels = localizedOptions
    .filter((item) => selectedOptions.includes(item.id))
    .map((item) => item.label);
  const estimateTotal = calculateEstimate(siteType || null, selectedOptions);
  const estimateMessage = t.calculator.estimateMessage(
    selectedSiteType?.label ?? '',
    selectedOptionLabels.length ? selectedOptionLabels.join(', ') : language === 'ru' ? 'Нет' : 'None',
    estimateTotal.toLocaleString(language === 'ru' ? 'ru-RU' : 'en-US'),
  );
  const estimateWhatsAppUrl = `https://wa.me/79955152981?text=${encodeURIComponent(estimateMessage)}`;
  const whatsappUrl = `https://wa.me/79955152981?text=${encodeURIComponent(language === 'ru' ? 'Здравствуйте! Хочу сайт' : 'Hello! I’d like a website.')}`;
  const languageHref = language === 'ru'
    ? `${import.meta.env.BASE_URL}en/`
    : import.meta.env.BASE_URL === './' ? '../' : import.meta.env.BASE_URL;
  const localizedConcepts = businessConcepts.map((concept) => ({
    ...concept,
    ...t.concepts.items[concept.id],
  }));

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
    <div className="portfolio" id="top" data-theme={theme}>
      <header className="site-header">
        <nav className="container nav-bar" aria-label={t.nav.aria}>
          <a className="brand" href="#top" onClick={closeMenu} aria-label={t.nav.home}>
            <span className="brand-mark"><Braces size={17} /></span>
            <span>{language === 'ru' ? 'Портфолио' : 'Portfolio'}<span className="brand-period">.</span></span>
          </a>
          <div className={`nav-links${menuOpen ? ' is-open' : ''}`} id="primary-links">
            <a href="#projects" onClick={closeMenu}>{t.nav.projects}</a>
            <a href="#pricing" onClick={closeMenu}>{t.nav.pricing}</a>
            <a href="#process" onClick={closeMenu}>{t.nav.process}</a>
            <a href="#benefits" onClick={closeMenu}>{t.nav.benefits}</a>
            <a href="#about" onClick={closeMenu}>{t.nav.about}</a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>{t.nav.contact} <ArrowUpRight size={14} /></a>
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
          <div className="nav-contact-actions">
            <a className="button button-primary nav-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-testid="link-header-whatsapp">
              {t.nav.whatsapp} <ArrowUpRight size={15} />
            </a>
            <TelegramAction
              label={t.contact.telegram}
              unavailableLabel={t.contact.telegramUnavailable}
              testId="link-header-telegram"
              className="nav-telegram"
            />
            <a className="button button-secondary nav-max" href={MAX_URL} target="_blank" rel="noopener noreferrer" data-testid="link-header-max">
              {t.nav.max} <ArrowUpRight size={15} />
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy-block">
              <p className="eyebrow">{t.hero.eyebrow}</p>
              <h1>
                {t.hero.title}{' '}
                <span><span className="hero-key-accent">{t.hero.titleAccentLead}</span>{t.hero.titleAccent}</span>
              </h1>
              <p className="hero-copy">{t.hero.description}</p>
              <p className="hero-employment-note">{t.hero.employmentNote}</p>
              <div className="hero-actions">
                <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-testid="link-hero-whatsapp">{t.nav.whatsapp} <ArrowUpRight size={16} /></a>
                <TelegramAction
                  label={t.contact.telegram}
                  unavailableLabel={t.contact.telegramUnavailable}
                  testId="link-hero-telegram"
                />
                <a className="button button-secondary" href={MAX_URL} target="_blank" rel="noopener noreferrer" aria-label={t.contact.maxAria} data-testid="link-hero-max">{t.nav.max} <ArrowUpRight size={16} /></a>
              </div>
              <p className="hero-phone">{contactPhone}</p>
            </div>
            <div className="hero-showcase reveal">
              <span className="hero-showcase-badge">
                <Check size={14} aria-hidden="true" />
                {t.hero.previewBadge}
              </span>
              <img
                src={`${import.meta.env.BASE_URL}concept-lyumen-photo-studio.webp`}
                srcSet={getResponsiveWebpSrcSet(`${import.meta.env.BASE_URL}concept-lyumen-photo-studio.webp`, 1440)}
                sizes="(max-width: 900px) calc(100vw - 32px), 50vw"
                alt={t.hero.screenshotAlt}
                width="1440"
                height="1000"
                fetchPriority="high"
              />
            </div>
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
            <div className="project-grid">
              {visibleProjects.map((project, index) => (
                <article
                  className={`project-card reveal${index % 2 === 1 ? ' reveal-late' : ''}`}
                  key={project.index}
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

        <section className="section business-concepts" aria-labelledby="business-concepts-heading" data-testid="section-business-concepts">
          <div className="container">
            <div className="section-head reveal">
              <div>
                <p className="section-kicker">{t.concepts.kicker}</p>
                <h2 id="business-concepts-heading">{t.concepts.title}</h2>
              </div>
              <p className="section-intro">{t.concepts.intro}</p>
            </div>
            <div className="business-concept-grid">
              {localizedConcepts.map(({ id, title, description, image, imageAlt, url, stack }) => (
                <article className="business-concept-card reveal" key={id} data-testid={`card-business-concept-${id}`}>
                  <picture className="concept-screenshot" data-testid={`visual-business-concept-${id}`}>
                    <source type="image/webp" srcSet={getResponsiveWebpSrcSet(image, 1440)} sizes={projectImageSizes} />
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
                    {stack && (
                      <div
                        className="project-stack"
                        role="list"
                        aria-label={language === 'ru' ? 'Технологии проекта' : 'Project technologies'}
                        data-testid={`list-technologies-concept-${id}`}
                      >
                        {stack.split(' · ').map((technology) => (
                          <span role="listitem" key={technology}>{technology}</span>
                        ))}
                      </div>
                    )}
                    <a
                      className="button button-primary concept-cta"
                      href={`https://wa.me/79955152981?text=${encodeURIComponent(t.concepts.whatsappMessage(title))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`link-business-concept-${id}`}
                    >
                      {t.concepts.cta} <ArrowUpRight size={15} />
                    </a>
                    {url && (
                      <a
                        className="concept-live-link"
                        href={url}
                        target={url.includes('.vercel.app') ? '_self' : '_blank'}
                        rel={url.includes('.vercel.app') ? undefined : 'noopener noreferrer'}
                        data-testid={`link-live-concept-${id}`}
                      >
                        {t.concepts.openSite} <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                    {!url && id === 'hlebny-omsk' && (
                      <span className="concept-live-status">{t.concepts.comingSoon}</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <p className="business-concept-note" data-testid="text-business-concept-note">{t.concepts.note}</p>
          </div>
        </section>

        <section className="section estimate" id="estimate">
          <div className="container">
            <div className="section-head reveal">
              <div><p className="section-kicker">{t.calculator.kicker}</p><h2>{t.calculator.title}</h2></div>
              <p className="section-intro">{t.calculator.intro}</p>
            </div>
            <div className="estimate-card" data-testid="card-estimate">
              <fieldset className={`estimate-step${siteType ? '' : ' is-active'}`}>
                <legend><span>01</span> {t.calculator.siteType}</legend>
                <div className="estimate-choice-list estimate-plan-list">
                  {localizedSiteTypes.map(({ id, label, price, cardTitle }, index) => (
                    <label
                      className={`estimate-choice${siteType === id ? ' is-selected' : ''}`}
                      key={id}
                      title={cardTitle}
                    >
                      <input
                        type="radio"
                        name="estimate-site-type"
                        value={id}
                        checked={siteType === id}
                        onChange={() => setSiteType(id)}
                        data-testid={`input-estimate-type-${index + 1}`}
                      />
                      <span className="choice-radio" aria-hidden="true" />
                      <span className="choice-label">{label}</span>
                      <span className="choice-price">{t.calculator.priceFrom} {formatPrice(price, language)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset className={`estimate-step${siteType && selectedOptions.length === 0 ? ' is-active' : ''}`}>
                <legend><span>02</span> {t.calculator.addOns}</legend>
                <div className="estimate-choice-list estimate-addon-list">
                  {localizedOptions.map(({ id, label, price }, index) => (
                    <label className={`estimate-choice estimate-checkbox${id === 'speed' ? ' estimate-choice-speed' : ''}${selectedOptions.includes(id) ? ' is-selected' : ''}`} key={id}>
                      <input
                        type="checkbox"
                        checked={selectedOptions.includes(id)}
                        onChange={(event) => setSelectedOptions((current) => event.target.checked ? [...current, id] : current.filter((option) => option !== id))}
                        data-testid={`input-estimate-option-${index + 1}`}
                      />
                      <span className="choice-check" aria-hidden="true"><Check size={13} /></span>
                      <span className="choice-label">{label}</span>
                      <span className="choice-price">{language === 'ru' ? '+' : '+ '}{formatPrice(price, language)}</span>
                    </label>
                  ))}
                </div>
                <p className="estimate-step-hint">{t.calculator.addOptionsHint}</p>
              </fieldset>
              <div className={`estimate-step estimate-summary-step${selectedSiteType ? ' is-active' : ''}`} aria-live="polite">
                <div className="estimate-summary-card">
                  <p className="estimate-result-kicker">{t.calculator.estimateKicker}</p>
                  <p className="estimate-total-label">{t.calculator.estimateHeading}</p>
                  <p className="estimate-total" data-testid="text-estimate-total">
                    {selectedSiteType ? `${t.calculator.priceFrom} ${formatPrice(estimateTotal, language)}` : '—'}
                  </p>
                  <p className="estimate-selection-summary" data-testid="list-estimate-selected">
                    {selectedSiteType
                      ? [selectedSiteType.label, ...selectedOptionLabels].join(' · ')
                      : t.calculator.selectType}
                  </p>
                  <div className={`estimate-summary-actions${selectedSiteType ? ' has-selection' : ''}`}>
                    {selectedSiteType ? (
                      <>
                        <a
                          className="button button-primary estimate-cta"
                          href={estimateWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid="link-estimate-whatsapp"
                        >
                          {t.calculator.whatsapp} <ArrowUpRight size={16} />
                        </a>
                        <TelegramAction
                          label={t.contact.telegram}
                          unavailableLabel={t.contact.telegramUnavailable}
                          testId="link-estimate-telegram"
                          className="estimate-cta"
                        />
                        <a
                          className="button button-secondary estimate-cta"
                          href={MAX_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={t.contact.maxAria}
                          data-testid="link-estimate-max"
                        >
                          {t.nav.max} <ArrowUpRight size={16} />
                        </a>
                      </>
                    ) : (
                      <button
                        className="button button-primary estimate-cta"
                        type="button"
                        disabled
                        data-testid="link-estimate-whatsapp"
                      >
                        {t.calculator.whatsapp} <ArrowUpRight size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <p className="estimate-disclaimer">{t.calculator.disclaimer}</p>
          </div>
        </section>

        <section className="section pricing" id="pricing">
          <div className="container">
            <div className="section-head reveal">
              <div><p className="section-kicker">{t.pricing.kicker}</p><h2>{t.pricing.title}</h2></div>
              <p className="section-intro">{t.pricing.intro}</p>
            </div>
            <div className="pricing-grid">
              {localizedSiteTypes.map((plan) => (
                <article className={`price-card${plan.featured ? ' price-featured' : ''} reveal${plan.featured ? ' reveal-late' : ''}`} key={plan.id}>
                  <span className="price-number">{plan.kicker}</span>
                  <h3>{plan.cardTitle}</h3>
                  <p className="price-amount">{t.calculator.priceFrom} {formatPrice(plan.price, language)}</p>
                  <ul className="price-features">
                    {plan.features.map(({ title, detail }) => (
                      <li key={title}>
                        <Check size={14} aria-hidden="true" />
                        <span><strong>{title}</strong> — {detail}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="price-term">{plan.term}</p>
                  <a className="button button-secondary price-select" href="#estimate" onClick={() => setSiteType(plan.id)} data-testid={`link-price-select-${plan.id}`}>{t.pricing.select}</a>
                </article>
              ))}
            </div>
            <div className="pricing-bottom">
              <p className="pricing-guarantee">{t.pricing.guarantee}</p>
              <div className="pricing-notes">
                {t.pricing.notes.map((note) => <p key={note}>{note}</p>)}
                <div className="pricing-calculator-callout">
                  <p>{t.pricing.calculatorCallout}</p>
                  <a className="button button-secondary pricing-calculator-link" href="#estimate" data-testid="link-pricing-calculator">
                    {t.pricing.calculatorLink} <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
              <div className="pricing-contact">
                <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-testid="link-pricing-whatsapp">{t.nav.whatsapp} <ArrowUpRight size={15} /></a>
                <TelegramAction
                  label={t.contact.telegram}
                  unavailableLabel={t.contact.telegramUnavailable}
                  testId="link-pricing-telegram"
                />
                <a className="button button-secondary" href={MAX_URL} target="_blank" rel="noopener noreferrer" aria-label={t.contact.maxAria} data-testid="link-pricing-max">
                  {t.nav.max} <ArrowUpRight size={15} />
                </a>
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
                <div className="benefit-item" key={benefit} data-testid={`text-benefit-${index + 1}`}><span className="benefit-check"><Check size={16} /></span><span className="benefit-index">0{index + 1}</span><p>{benefit}</p></div>
              ))}
            </div>
          </div>
        </section>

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
            </div>
          </div>
        </section>

        {language === 'ru' && <RussianTrustSections />}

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
                    <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-testid="link-contact-whatsapp">
                      {t.nav.whatsapp} <ArrowUpRight size={15} />
                  </a>
                    <TelegramAction
                      label={t.contact.telegram}
                      unavailableLabel={t.contact.telegramUnavailable}
                      testId="link-contact-telegram"
                    />
                    <a className="button button-secondary" href={MAX_URL} target="_blank" rel="noopener noreferrer" aria-label={t.contact.maxAria} data-testid="link-contact-max">
                      {t.nav.max} <ArrowUpRight size={15} />
                  </a>
                </div>
                <p className="contact-number">{language === 'en' ? 'WhatsApp / Telegram / Max / phone:' : 'WhatsApp / Telegram / Max / телефон:'} {contactPhone}</p>
                <a className="contact-email" href="mailto:tsf@chvladisl.ru" data-testid="link-contact-email">{t.contact.email} <ArrowUpRight size={13} /></a>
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
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="footer-brand" href="#top"><span className="brand-mark"><Braces size={15} /></span><span>{t.footer.brand}</span></a>
          <a className="footer-github" href="https://github.com/vc1797309-png" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a
            className="footer-metrika"
            href="https://metrika.yandex.ru/stat/?id=115118161&amp;from=informer"
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label={language === 'en' ? 'Open Yandex Metrica statistics' : 'Открыть статистику Яндекс.Метрики'}
          >
            {metrikaImageFailed ? (
              <span className="footer-metrika-fallback" aria-hidden="true">
                {language === 'en' ? 'Yandex Metrica' : 'Яндекс.Метрика'}
              </span>
            ) : (
              <img
                src="https://metrika-informer.com/informer/115118161/3_1_FFFFFFFF_F3EEEEFF_0_pageviews"
                alt={language === 'en' ? 'Yandex Metrica' : 'Яндекс.Метрика'}
                title={language === 'en'
                  ? "Yandex Metrica: today's pageviews, visits and unique visitors"
                  : 'Яндекс.Метрика: данные за сегодня (просмотры, визиты и уникальные посетители)'}
                className="footer-metrika-image"
                data-cid="115118161"
                data-lang={language}
                onError={() => setMetrikaImageFailed(true)}
              />
            )}
          </a>
          <span className="footer-note">{t.footer.note}</span>
          <a className="back-top" href="#top" aria-label={t.footer.backTopAria}>{t.footer.backTop} <ArrowUp size={14} /></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
