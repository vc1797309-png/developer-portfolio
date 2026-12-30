export type Language = 'ru' | 'en';
export const paymentFaqAnswers = {
  ru: 'Если итоговая смета не превышает 25 000 ₽, предоплаты нет: вы оплачиваете работу после проверки готового сайта на тестовом домене. Для смет выше 25 000 ₽ — оплата по договору в два этапа: 30% после утверждения прототипа, 70% после сдачи и проверки. После оплаты передаю исходники и доступы.',
  en: 'If the final estimate is RUB 25,000 or less, there is no prepayment: you pay after reviewing the finished website on a test domain. Estimates above RUB 25,000 use two contract installments: 30% after prototype approval, 70% after handoff and review. Source files and access are handed over after payment.',
} as const;

export type PricingPlanId = 'businessCard' | 'company' | 'catalog' | 'crm-basic' | 'crm-erp';

export type PricingPlan = {
  id: PricingPlanId;
  kicker: string;
  title: string;
  subtitle?: string;
  price: string;
  features: string[];
  term: string;
};
export type ProjectTranslation = {
  title: string;
  category: string;
  description: string;
  task: string;
  solution: string;
  result: string;
  businessBenefit: string;
  engineeringFocus: string;
  features?: string[];
  imageAlt: string;
  state: string;
};

export type PortfolioCopy = {
  seo: {
    title: string;
    description: string;
    ogDescription: string;
  };
  language: {
    switchLabel: string;
    linkLabel: string;
  };
  theme: {
    switchToDark: string;
    switchToLight: string;
  };
  nav: {
    aria: string;
    home: string;
    openMenu: string;
    closeMenu: string;
    projects: string;
    crm: string;
    pricing: string;
    calculator: string;
    contact: string;
    calculators: string;
    process: string;
    benefits: string;
    about: string;
    whatsapp: string;
    max: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccentLead: string;
    titleAccent: string;
    description: string;
    directNote: string;
    calculateCta: string;
    crmDemoCta: string;
    screenshotAlt: string;
    previewBadge: string;
    trustBadges: string[];
    dealLine: string;
    crmRoles: { owner: string; manager: string; customer: string };
    crmRoleDescriptions: { owner: string; manager: string; customer: string };
    crmRoleViews: {
      owner: {
        title: string;
        metrics: { label: string; value: string }[];
        chartTitle: string;
        chartSample: string;
        breakEvenLabel: string;
        note: string;
      };
      manager: {
        title: string;
        columns: [string, string, string, string];
        rows: { district: string; order: string; assignment: string; status: string }[];
        note: string;
      };
      customer: { title: string; intro: string; offers: string[]; action: string; note: string };
    };
  };
  projects: {
    kicker: string;
    title: string;
    intro: string;
    filterAria: string;
    filters: Record<string, string>;
    businessBenefitLabel: string;
    allCount: (count: number) => string;
    foundCount: (count: number) => string;
    screenshotCaption: string;
    openSite: string;
    openSiteAria: (title: string) => string;
    analyzeCase: string;
    note: string;
    items: Record<string, ProjectTranslation>;
  };
  visuals: {
    schematic: string;
    workshop: string;
    lesson: string;
    blankSize: string;
    progress: string;
    offline: string;
    website: string;
    learningContent: string;
    readOnly: string;
    app: string;
    natureBrand: string;
    natureKicker: string;
    natureTitle: string;
    natureTopics: string[];
    natureNote: string;
    courierOrder: string;
    courierSteps: string;
    courierLabels: string[];
    courierFoot: string[];
    courierFormats: string;
    blueprintTitle: string;
    blueprintNote: string;
  };
  concepts: {
    kicker: string;
    title: string;
    intro: string;
    cta: string;
    openSite: string;
    comingSoon: string;
    previewConcept: string;
    whatsappMessage: (title: string) => string;
    note: string;
    items: Record<string, { title: string; description: string; imageAlt: string; stack?: string }>;
  };
  pricing: {
    kicker: string;
    title: string;
    intro: string;
    groups: { websites: string; systems: string };
    select: string;
    configure: string;
    guarantee: string;
    notes: string[];
    plans: PricingPlan[];
    extrasTitle: string;
    extrasBody: string;
    extrasAction: string;
  };
  benefits: {
    kicker: string;
    title: string;
    intro: string;
    summary: string;
    cards: {
      title: string;
      body: string;
      label?: string;
      comparison?: { custom: string; platform: string };
    }[];
  };
  process: {
    kicker: string;
    title: string;
    intro: string;
    steps: { title: string; text: string; detail?: string; artifact: string }[];
    caption: string;
  };
  handover: {
    kicker: string;
    open: string;
    title: string;
    intro: string;
    close: string;
    readmeTitle: string;
    readmeLines: string[];
    checklistTitle: string;
    checklist: string[];
    npdLabel: string;
    npdTitle: string;
    npdDescription: string;
    npdFormula: string;
    npdNote: string;
  };
  leadStatusTracker: {
    kicker: string;
    open: string;
    title: string;
    intro: string;
    codeLabel: string;
    codePlaceholder: string;
    submit: string;
    checking: string;
    invalid: string;
    notFound: string;
    rateLimited: string;
    unavailable: string;
    unknown: string;
    stages: [string, string, string];
    progressLabel: string;
    close: string;
  };
  solutionFinder: {
    kicker: string; title: string; intro: string; goal: string; goals: { leads: string; company: string; excel: string };
    materials: string; ready: string; help: string; recommendation: string; apply: string;
  };
  floatingEstimate: { label: string; project: string; total: string; days: string; expand: string; collapse: string; contact: string; };
  audit: {
    kicker: string; title: string; intro: string; taskLabel: string; taskPlaceholder: string;
    contactLabel: string; contactPlaceholder: string; methodLabel: string;
    methodOptions: { none: string; max: string; email: string; telegram: string };
    consent: string; policy: string; submit: string; sending: string;
    success: string; logged: string; error: string; errorMax: string; errorEmail: string;
    taskError: string; contactError: string; contactEmailError: string; consentError: string;
  };
  about: {
    kicker: string;
    title: string;
    location: string;
    avatarAlt: string;
    name: string;
    description: string;
    localPresence: string;
    techTitle: string;
    techDescription: string;
    techGroups: { label: string; items: string[] }[];
  };
  contact: {
    kicker: string;
    title: string;
    intro: string;
    maxAria: string;
    email: string;
    honesty: string;
    telegram: string;
    telegramUnavailable: string;
    formKicker: string;
    formTitle: string;
    formIntro: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      nameRequired: string;
      nameTooLong: string;
      nameTooShort: string;
        contactLabel: string;
        contactPlaceholder: string;
        contactRequired: string;
        emailContactRequired: string;
        contactTooLong: string;
        contactTooShort: string;
        preferredContactLabel: string;
        preferredContactOptions: { max: string; email: string; telegram: string; whatsapp: string; call: string };
      messageLabel: string;
      messagePlaceholder: string;
      messageRequired: string;
      messageTooLong: string;
      messageTooShort: string;
      privacy: string;
      consentLead: string;
      privacyPolicyLink: string;
      consentHint: string;
      consentRequired: string;
      consentAccepted: string;
      responseNote: string;
      submit: string;
      sending: string;
      success: string;
        logged: string;
      error: string;
        errorEmail: string;
      errorWhatsapp: string;
      errorTelegram: string;
      errorMax: string;
    };
    privacyPolicy: {
      title: string;
      intro: string;
      disclaimer: string;
      sections: { title: string; body: string }[];
      close: string;
    };
  };
  footer: {
    brand: string;
    note: string;
    backTop: string;
    backTopAria: string;
  };
};

function projectNoun(count: number) {
  const lastTwo = Math.abs(count) % 100;
  const last = Math.abs(count) % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return 'проектов';
  if (last === 1) return 'проект';
  if (last >= 2 && last <= 4) return 'проекта';
  return 'проектов';
}

export const portfolioCopy: Record<Language, PortfolioCopy> = {
  ru: {
    seo: {
      title: 'Создание сайтов и CRM в Омске и по всей России — Владислав Булов | Разработка под ключ',
      description: 'Разработка сайтов, каталогов и отраслевых CRM для бизнеса в Омске и по всей России за 3–25 дней. Официальный договор и чек самозанятого, без предоплаты до 25 000 ₽. Исходники в Git.',
      ogDescription: 'Разработка сайтов, каталогов и отраслевых CRM для бизнеса в Омске и по всей России за 3–25 дней. Официальный договор и чек самозанятого, без предоплаты до 25 000 ₽. Исходники в Git.',
    },
    language: { switchLabel: 'EN', linkLabel: 'Переключить на английский' },
    theme: { switchToDark: 'Включить тёмную тему', switchToLight: 'Включить светлую тему' },
    nav: {
      aria: 'Основная навигация',
      home: 'В начало страницы',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      projects: 'Примеры сайтов',
      crm: 'B2B и CRM',
      pricing: 'Цены',
      calculator: 'Калькулятор',
      contact: 'Контакты',
      calculators: 'Калькуляторы',
      process: 'Этапы',
      benefits: 'Что получите',
      about: 'Обо мне',
      whatsapp: 'Написать в WhatsApp',
      max: 'Написать в MAX',
    },
    hero: {
      eyebrow: 'Владислав Булов · Разработка сайтов и CRM · Омск и вся Россия',
      title: 'Сайты и CRM для бизнеса в Омске и по всей России —',
      titleAccentLead: 'с оплатой',
      titleAccent: ' по договору',
      description: 'Запускаю сайты и отраслевые CRM за 3–25 дней. Личные встречи в Омске и отлаженная удалённая работа по всей РФ. До 25 000 ₽ — оплата только после проверки готового результата на тестовом домене.',
      directNote: 'Общаетесь напрямую с разработчиком, без менеджеров и навязанных допуслуг',
      calculateCta: 'Рассчитать стоимость за 30 сек',
      crmDemoCta: 'Смотреть живые демо CRM',
      screenshotAlt: 'Скриншот первого экрана концепта фотостудии «Люмен» в Омске',
      previewBadge: 'Пример сайта для локального бизнеса',
      trustBadges: [
        'До 25 000 ₽ — оплата после проверки; выше — по договору 30/70',
        'Официально: договор и чек самозанятого',
        'Онлайн-консультация; личная встреча доступна в Омске',
        'Бесплатная консультация: лично в Омске или онлайн по всей России',
      ],
      dealLine: 'Без предоплаты до 25 000 ₽ · Официальный договор и чек · Исходники в Git',
      crmRoles: { owner: 'Кабинет владельца', manager: 'Экран менеджера', customer: 'Интерфейс клиента' },
      crmRoleDescriptions: {
        owner: 'Динамика выручки, отметка точки окупаемости и сверка кассы на одном демо-экране.',
        manager: 'Активные заказы с округом, маршрутом или мастером и текущим статусом.',
        customer: 'Пример витрины, где клиент оформляет заказ.',
      },
      crmRoleViews: {
        owner: {
          title: 'Панель владельца',
          metrics: [
            { label: 'Выручка', value: 'Динамика' },
            { label: 'Точка окупаемости', value: 'Расчёт' },
            { label: 'Контроль кассы', value: 'Сверка' },
          ],
          chartTitle: 'Динамика выручки',
          chartSample: 'Условные данные · только демо',
          breakEvenLabel: 'Точка окупаемости',
          note: 'Демо-экран · без реальных данных бизнеса',
        },
        manager: {
          title: 'Активные заказы',
          columns: ['Округ', 'Заказ', 'Маршрут / мастер', 'Статус'],
          rows: [
            { district: 'Центральный', order: 'Заказ в работе', assignment: 'Маршрут 01 · Мастер 01', status: 'Назначен' },
            { district: 'Ленинский', order: 'Новая заявка', assignment: 'Маршрут 02 · Мастер 02', status: 'Ожидает' },
            { district: 'Кировский', order: 'Заказ в работе', assignment: 'Маршрут 03 · Мастер 03', status: 'В пути' },
          ],
          note: 'Примерные записи · данные клиентов не используются',
        },
        customer: {
          title: 'Оформление заказа',
          intro: 'Выберите услугу и оставьте параметры',
          offers: ['Каталог услуг', 'Параметры заказа', 'Контакт для связи'],
          action: 'Продолжить оформление',
          note: 'Демо-интерфейс · пример',
        },
      },
    },
    projects: {
      kicker: '06 — ИНЖЕНЕРНЫЕ ПРОЕКТЫ И R&D',
      title: 'Инженерные R&D и pet-проекты',
      intro: 'Собственные продукты и исследовательские прототипы. Здесь я тестирую поисковые движки, расчётные формулы и офлайн-режим (PWA), чтобы затем внедрять проверенные решения в коммерческие сайты и CRM клиентов',
      filterAria: 'Фильтр проектов',
      filters: {
        all: 'Все',
        calculators: 'Калькуляторы и квизы',
        pwa: 'PWA и офлайн',
        knowledge: 'Базы знаний и SEO',
        'react-next': 'React / Next.js',
      },
      businessBenefitLabel: 'Польза для бизнеса:',
      allCount: (count) => count === 1 ? 'Показан 1 проект' : `Показаны все ${count} ${projectNoun(count)}`,
      foundCount: (count) => `Найдено ${count} ${projectNoun(count)}`,
      screenshotCaption: 'Реальный скриншот проекта',
      openSite: 'Открыть проект',
      openSiteAria: (title) => `Открыть проект «${title}» в новой вкладке`,
      analyzeCase: 'Инженерный разбор',
      note: 'Также делал мобильное приложение с офлайн-контентом и API — детали по запросу.',
      items: {
        '01': {
          title: 'Понятный компьютер',
          category: 'Сайт · справочник',
          description: 'Справочник по компьютерной грамотности с быстрым поиском по материалам и сохранением прогресса чтения на устройстве.',
          task: 'Сделать русскоязычный справочник, в котором начинающий пользователь быстро найдёт ответ по компьютерной грамотности.',
          solution: 'Реализовал клиентский индекс и поиск по материалам; прогресс чтения сохраняется в LocalStorage.',
          result: 'Подход подходит для справочных и обучающих разделов, где важны быстрый поиск и продолжение чтения на том же устройстве.',
          businessBenefit: 'Помогает посетителю быстрее находить ответы и возвращаться к прерванному чтению.',
          engineeringFocus: 'КЛИЕНТСКИЙ ПОИСК · LOCALSTORAGE',
          features: [
            'Индексирование материалов на стороне клиента',
            'Поиск по статьям и разделам',
            'Хранение прогресса чтения в LocalStorage',
            'Восстановление состояния на этом устройстве',
          ],
          imageAlt: 'Скриншот сайта «Понятный компьютер» с каталогом справочных материалов',
          state: 'Скриншот опубликованного сайта',
        },
        '02': {
          title: 'Столярная мастерская',
          category: 'Сайт · база знаний',
          description: 'Учебная база по столярному делу с фильтрами материалов и интерактивными проверочными квизами.',
          task: 'Собрать учебный сайт, где столяр найдёт уроки, планы проектов и проверенные справочные материалы.',
          solution: 'Организовал материалы по темам и добавил фильтры для подбора уроков, а также интерактивные квизы для проверки понимания.',
          result: 'Такая структура применима в каталогах обучения, где нужно сузить выбор материалов и закрепить изученное.',
          businessBenefit: 'Упрощает выбор подходящего материала и превращает чтение в проверяемый учебный сценарий.',
          engineeringFocus: 'ФИЛЬТРЫ · ИНТЕРАКТИВНЫЕ КВИЗЫ',
          features: [
            'Фильтры для подбора материалов по тематике',
            'Интерактивные квизы для закрепления материала',
            'Связанные уроки и проекты в общей структуре',
          ],
          imageAlt: 'Скриншот сайта «Столярная мастерская» с учебными материалами',
          state: 'Скриншот опубликованного сайта',
        },
        '03': {
          title: 'Здоровье в ритме природы',
          category: 'Сайт · справочник',
          description: 'Тематический справочник о здоровье с генерацией страниц Next.js и семантической SEO-структурой.',
          task: 'Подготовить структурированный тематический справочник с отдельными страницами материалов.',
          solution: 'Использовал статическую генерацию страниц Next.js, оптимизацию изображений и семантическую SEO-разметку с вниманием к Core Web Vitals.',
          result: 'Решение можно применять для контентных сайтов, которым нужны индексируемые страницы и аккуратная загрузка визуальных материалов; числовые показатели не заявляются.',
          businessBenefit: 'Создаёт техническую основу для индексации контента и удобного просмотра на разных устройствах.',
          engineeringFocus: 'NEXT.JS SSG · SEO · CORE WEB VITALS',
          features: [
            'Статическая генерация страниц Next.js',
            'Оптимизация изображений средствами Next.js',
            'Семантическая структура страниц',
            'Внимание к требованиям Core Web Vitals',
          ],
          imageAlt: 'Скриншот главной страницы сайта «Здоровье в ритме природы» с лесным фоном и заголовком',
          state: 'Скриншот опубликованного сайта',
        },
        '04': {
          title: 'Чистый чертёж',
          category: 'Сайт · справочник',
          description: 'Справочник по деревянному строительству с каталогом чертежей и расчётными инструментами.',
          task: 'Объединить чертежи и расчёты в одном понятном инструменте для самостоятельного планирования работ.',
          solution: 'Разделил расчёты на модульные TypeScript-калькуляторы с проверкой вводимых значений и связал их с каталогом чертежей.',
          result: 'Подход можно переносить в отраслевые каталоги, где посетителю нужно перейти от справочной схемы к расчёту.',
          businessBenefit: 'Связывает информационный каталог с прикладными расчётами и помогает пользователю пройти путь от выбора к оценке.',
          engineeringFocus: 'TYPESCRIPT · ВАЛИДАЦИЯ · КАТАЛОГ ЧЕРТЕЖЕЙ',
          features: [
            'Модульные калькуляторы на TypeScript',
            'Проверка входных значений',
            'Каталог чертежей и справочных материалов',
            'Расчётные сценарии для деревянных конструкций',
          ],
          imageAlt: 'Скриншот главной страницы «Чистый чертёж» с каталогом проектов, калькуляторами и базой знаний',
          state: 'Скриншот опубликованного сайта',
        },
        '05': {
          title: 'Основы работы курьером',
          category: 'Сайт · справочник',
          description: 'Практический справочник для курьеров с PWA-режимом и доступом к материалам офлайн.',
          task: 'Дать начинающему курьеру цельный справочник — от выбора формата работы до безопасной доставки заказа.',
          solution: 'Настроил PWA-модель с service worker и кэшированием материалов для доступа при отсутствии сети.',
          result: 'Паттерн подходит для инструкций и справочников, которыми пользуются в дороге или при нестабильном подключении.',
          businessBenefit: 'Оставляет инструкции доступными без сети и позволяет использовать мобильный интерфейс без публикации отдельного приложения в магазине.',
          engineeringFocus: 'PWA · SERVICE WORKERS · OFFLINE CACHE',
          features: [
            'Установка сайта как PWA',
            'Service worker для обработки офлайн-сценариев',
            'Кэш материалов для доступа без сети',
            'Справочные разделы по этапам работы',
          ],
          imageAlt: 'Скриншот главной страницы «Основы работы курьером» с иллюстрацией форматов доставки и маршрутом новичка',
          state: 'Скриншот опубликованного сайта',
        },
      },
    },
    visuals: {
      schematic: 'СХЕМА · НЕ СКРИНШОТ',
      workshop: 'Мастерская',
      lesson: 'УРОК · 08 МИН',
      blankSize: 'Разметка заготовки',
      progress: 'Прогресс на устройстве',
      offline: 'доступно офлайн',
      website: 'Сайт',
      learningContent: 'учебный контент',
      readOnly: 'только чтение',
      app: 'Приложение',
      natureBrand: 'В РИТМЕ ПРИРОДЫ',
      natureKicker: 'СПРАВОЧНИК · 9 ТЕМ',
      natureTitle: 'Здоровье в ритме природы',
      natureTopics: ['Питание', 'Движение', 'Сон'],
      natureNote: 'привычки без спешки',
      courierOrder: 'ТИПИЧНЫЙ ЗАКАЗ',
      courierSteps: '05 ШАГОВ',
      courierLabels: ['Получить', 'Построить путь', 'Доставить'],
      courierFoot: ['чек-лист', 'безопасность', 'ответы'],
      courierFormats: 'пешком · велосипед · электровелосипед',
      blueprintTitle: 'СХЕМА УЗЛА',
      blueprintNote: 'ЧЕРТЕЖИ · РАСЧЁТЫ · ТЕХНОЛОГИИ',
    },
    concepts: {
      kicker: '01 — ПРИМЕРЫ САЙТОВ ДЛЯ ВАШЕГО БИЗНЕСА',
      title: 'Коммерческие прототипы сайтов для бизнеса',
      intro: 'Демонстрационные примеры показывают, как можно представить услуги, каталог и запись. Состав и сроки адаптации фиксируем после обсуждения вашей задачи.',
      cta: 'Хочу такой же сайт',
      openSite: 'Смотреть живой пример',
      comingSoon: 'Живой пример скоро появится',
    previewConcept: 'Посмотреть концепт',
      whatsappMessage: (title) => `Здравствуйте! Понравился концепт «${title}», хочу обсудить похожий сайт.`,
      note: 'Отраслевые решения, созданные на базе задач бизнеса Омска — легко адаптирую под ваш город и регион РФ. Это демонстрационные концепты, а не действующие компании.',
      items: {
        'beauty-salon': {
          title: 'Салон красоты',
          description: 'Цены без навязывания, запись в WhatsApp, фото мастеров',
          imageAlt: 'Скриншот первого экрана дизайн-концепта сайта салона красоты Atelier',
          stack: 'React · TypeScript · Vite · Tailwind CSS',
        },
        'auto-service': {
          title: 'Автосервис',
          description: 'Цены до ремонта, согласование каждого шага, гарантия',
          imageAlt: 'Скриншот первого экрана концепта сайта автосервиса с демонстрационной схемой диагностики',
          stack: 'React · TypeScript · Vite · Tailwind CSS',
        },
        'coffee-shop': {
          title: 'Кофейня',
          description: 'Розетки, Wi-Fi, завтраки до 12:00 — то, что важно каждый день',
          imageAlt: 'Скриншот первого экрана дизайн-концепта кофейни «Тихое утро»',
          stack: 'React · TypeScript · Vite · Tailwind CSS',
        },
        barbershop: {
          title: 'Барбершоп «Бритва и ломбард»',
          description: 'Тёмный выразительный первый экран, услуги барбершопа и запись на визит.',
          imageAlt: 'Скриншот концепта барбершопа «Бритва и ломбард» с тёмной фотографией и кнопкой записи',
          stack: 'React · TypeScript · Vite · Tailwind CSS · React Router · LocalStorage',
        },
        'stolyarnaya-sloboda': {
          title: 'Столярная слобода',
          description: 'Каталог вещей ручной работы, мастера Омска и заказы на изделия.',
          imageAlt: 'Скриншот концепта «Столярная слобода» с мастерской и изделиями из дерева',
          stack: 'React · TypeScript · Vite · Tailwind CSS · React Router · LocalStorage',
        },
        'lyumen-photo-studio': {
          title: 'Фотостудия «Люмен»',
          description: 'Атмосферная фотостудия, портфолио и запись на съёмку.',
          imageAlt: 'Скриншот концепта фотостудии «Люмен» с интерьером студии и предложением записаться на съёмку',
          stack: 'React · TypeScript · Vite · Tailwind CSS',
        },
        'hlebny-omsk': {
          title: 'Пекарня «Хлебный Омск»',
          description: 'Каталог выпечки и тортов, заказ и поиск пекарни в районе.',
          imageAlt: 'Скриншот концепта пекарни «Хлебный Омск» с хлебом и каталогом выпечки',
          stack: 'React · TypeScript · Vite · Tailwind CSS · PHP 8.1+ · MySQL / MariaDB · PDO · JSON API · LocalStorage',
        },
        'velodvizh-omsk': {
          title: 'ВелоДвиж Омск',
          description: 'Каталог велокомпонентов, подбор деталей и запись в сервис.',
          imageAlt: 'Скриншот концепта «ВелоДвиж Омск» с каталогом велотоваров и записью в сервис',
          stack: 'React · TypeScript · Vite · Tailwind CSS · React Router · LocalStorage',
        },
        'siberian-master-55': {
          title: 'Ремонт квартир «Сибирский Мастер 55»',
          description: 'Калькулятор сметы по новостройкам и вторичке Омска, примеры работ, поэтапная оплата и заявка через Email/MAX.',
          imageAlt: 'Скриншот опубликованного сайта «Сибирский Мастер 55» с калькулятором сметы и примерами ремонта',
        },
      },
    },
    pricing: {
      kicker: '04 — ЦЕНЫ',
      title: 'Тарифы на разработку сайтов и систем',
      intro: 'Понятные стартовые цены и согласованные объём и сроки. Работаю удалённо по всей России как самозанятый, выдаю чек.',
      groups: {
        websites: 'Сайты для привлечения клиентов',
        systems: 'Системы автоматизации и CRM',
      },
      select: 'Обсудить тариф',
      configure: 'Настроить в калькуляторе',
      guarantee: 'Если итоговая смета не превышает 25 000 ₽ — предоплаты нет. Для суммы выше 25 000 ₽ — 30% после прототипа и 70% после сдачи по договору.',
      notes: [
        'До начала разработки фиксируем ТЗ, сроки и стоимость в договоре. Структуру и сценарии согласуем заранее; правки прототипа до старта кода входят в стоимость.',
        'При сдаче подписываем акт приёмки, выдаю чек самозанятого и передаю ZIP-архив, репозиторий GitHub и README-инструкцию. 14 дней после запуска бесплатно исправляю баги; новый функционал согласуем отдельно.',
        'Точную цену назову после короткого созвона или переписки — бесплатно.',
        'В Омске доступна личная встреча; для клиентов по всей России проведу онлайн-брифинг.',
      ],
      plans: [
        {
          id: 'businessCard',
          kicker: '01 / СТАРТ',
          title: 'Сайт-визитка / Лендинг',
          subtitle: 'Для быстрого запуска рекламы в поиске и проверки спроса',
          price: 'от 12 000 ₽',
          features: [
            'Продуманная структура продающей страницы под ваши услуги.',
            'Адаптация под смартфоны и высокая скорость загрузки (Lighthouse 95+).',
            'Форма приёма заявок с уведомлениями в мессенджеры и на почту.',
            'Интерактивная карта проезда с меткой и построением маршрута.',
            'Базовая поисковая оптимизация, мета-теги и подключение аналитики.',
            'Перенос на ваш домен и передача всех исходников.',
          ],
          term: 'Срок: 3–5 рабочих дней',
        },
        {
          id: 'company',
          kicker: '02 / КОМПАНИЯ',
          title: 'Сайт компании (3–5 страниц)',
          subtitle: 'Для полноценной упаковки бизнеса, услуг, прайса и портфолио',
          price: 'от 20 000 ₽',
          features: [
            'До 5 проработанных страниц: главная, услуги, прайс-лист, примеры работ и контакты.',
            'Удобная навигация, быстрая загрузка и адаптивная мобильная версия.',
            'Формы захвата обращений с антиспам-защитой и соглашением по 152-ФЗ.',
            'Интеграция карт, виджета мессенджеров и целей аналитики на кнопки.',
            'Региональная SEO-разметка под Омск или ваш город России.',
            'Настройка корпоративной почты на домене и передача репозитория с инструкцией.',
          ],
          term: 'Срок: 5–8 рабочих дней',
        },
        {
          id: 'catalog',
          kicker: '03 / КАТАЛОГ',
          title: 'Многостраничный сайт / Каталог',
          subtitle: 'Для компаний с широким ассортиментом товаров, техники или услуг',
          price: 'от 28 000 ₽',
          features: [
            'Умный каталог с мгновенным поиском, фильтрами по параметрам и сортировкой.',
            'Детальные карточки позиций с характеристиками, фотогалереей и кнопкой заказа.',
            'Удобная корзина (список заказа) с пересчётом итоговой суммы и количества позиций.',
            'Мгновенная отправка сформированного заказа в бот мессенджера (Telegram / MAX) и на Email.',
            'Визуальная панель управления: меняйте цены, фото и наличие самостоятельно без кода.',
            'SEO-оптимизация категорий и автоматическая генерация карты сайта для поисковиков.',
            'Базовая защита от парсинга и передача полного комплекта исходников.',
          ],
          term: 'Срок: 8–12 рабочих дней',
        },
        {
          id: 'crm-basic',
          kicker: '04 / CRM СТАРТ',
          title: 'Базовая CRM / Учёт заявок',
          subtitle: 'Для отказа от хаоса в таблицах Excel и общих рабочих чатах',
          price: 'от 39 000 ₽',
          features: [
            'Единая база клиентов с историей обращений, комментариями и карточками сделок.',
            'Настраиваемые этапы воронки продаж и контроль сроков выполнения задач.',
            'Разграничение прав доступа: отдельные экраны для руководителя и менеджеров.',
            'Мгновенные уведомления о новых заявках и смене статусов через Telegram-бота.',
            'Поиск, фильтры по менеджерам и выгрузка отчётов в удобном формате.',
            'Размещение на вашем сервере в РФ без ежемесячной платы за каждого сотрудника.',
          ],
          term: 'Срок: 10–14 рабочих дней',
        },
        {
          id: 'crm-erp',
          kicker: '05 / B2B И ERP',
          title: 'Отраслевая B2B-система под ключ',
          subtitle: 'Для производственных, сервисных и логистических компаний со сложными процессами',
          price: 'от 65 000 ₽',
          features: [
            'Инженерные калькуляторы смет, расчёт маршрутов или складской учёт остатков.',
            'Автозаполнение реквизитов юрлиц по ИНН и генерация счетов/договоров в PDF.',
            'Личные кабинеты для ваших клиентов или выездных специалистов (с мобильным доступом).',
            'Гибкая ролевая модель доступа (RBAC) и журнал действий всех сотрудников в системе.',
            'Интеграция с внешними сервисами по API и настройка регулярного резервного копирования.',
            'Обучение команды, документация по архитектуре и расширенная гарантийная поддержка.',
          ],
          term: 'Срок: 15–25 рабочих дней',
        },
      ],
      extrasTitle: 'Нужны нестандартные модули (обмен с 1С, МойСклад, онлайн-оплата, парсинг прайсов)?',
      extrasBody: 'Соберите точную конфигурацию в калькуляторе выше или опишите задачу при обращении.',
      extrasAction: 'Перейти к калькулятору',
    },
    benefits: {
      kicker: '05 — ЧТО ВЫ ПОЛУЧИТЕ',
      title: 'Что вы получите',
      intro: 'Понятный результат, заранее согласованные условия и связь напрямую с исполнителем.',
      summary: '5 готовых B2B-систем и CRM с живым демо.',
      cards: [
        { title: '0 ₽ ежемесячной платы за платформу', body: 'Исходный код и права передаются вам. Платформенной абонплаты нет; отдельно оплачиваются только хостинг и домен.', label: 'ВЛАДЕНИЕ', comparison: { custom: 'Разовая разработка · свой код', platform: 'Конструктор · подписка платформе' } },
        { title: 'Полная передача прав и кода', body: 'Передаю исходный код и права: GitHub Repo, ZIP-архив, README с инструкцией и доступы по согласованному списку.', label: 'HANDOFF' },
        { title: 'Производительность и мобильный UX', body: 'Проверяю ключевые мобильные сценарии и производительность сайта. Целевой показатель Lighthouse — 95+.', label: 'LIGHTHOUSE 95+' },
        { title: 'Юридическая чистота и 152-ФЗ', body: 'Договор, оплата на счёт или по СБП с выдачей официального чека самозанятого для бухгалтерии. Объясняю, какие данные собираются и как с ними работаю; учитываю требования 152-ФЗ и размещаю сайт на российских серверах. Исправление багов — 14 дней после запуска.', label: '152-ФЗ · РФ' },
        { title: 'Прямая работа с архитектором', body: 'Обсуждаем архитектуру, задачу и изменения напрямую, без менеджеров-посредников.', label: 'СВЯЗЬ' },
      ],
    },
    process: {
      kicker: '03 — КАК ПРОХОДИТ РАБОТА',
      title: 'Как проходит работа: от задачи до сдачи',
      intro: 'Вы понимаете, что происходит на каждом этапе и когда ждать результат.',
      steps: [
        { title: 'Обсуждение задачи и фиксация условий', text: 'Обсуждаем задачу, заключаем договор и фиксируем объём работ, сроки и цену.', artifact: 'Результат этапа · договор, краткое ТЗ и согласованная смета.' },
        { title: 'Сборка сайта и тестовая ссылка', text: 'Собираю сайт и показываю готовую рабочую версию на тестовой ссылке.', artifact: 'Результат этапа · рабочий прототип на тестовом домене.' },
        { title: 'Правки по вашим комментариям', text: 'Вношу согласованные правки по вашим комментариям.', artifact: 'Результат этапа · проверенные мобильная и десктопная версии.' },
        { title: 'Оплата и передача сайта', text: 'Если итоговая смета до 25 000 ₽ включительно — предоплаты нет, оплата после проверки сайта на тестовом домене. Для суммы выше — 30% после утверждения прототипа и 70% после сдачи и проверки, по договору. Передаю исходники и доступы.', artifact: 'Результат этапа · акт приёмки, чек, исходный код, доступы и GitHub-репозиторий.' },
      ],
      caption: 'До 25 000 ₽ включительно — без предоплаты, после проверки на тестовом домене. Выше 25 000 ₽ — 30/70 по договору.',
    },
    handover: {
      kicker: 'ПЕРЕДАЧА ПРОЕКТА',
      open: 'Посмотреть пакет передачи заказчику',
      title: 'Что входит в пакет сдачи',
      intro: 'Пример документации и проверок, которые помогают принять проект и продолжить работу с ним.',
      close: 'Закрыть пакет передачи',
      readmeTitle: 'Пример структуры README.md',
      readmeLines: [
        '# Проект: [название]',
        '',
        '## Что входит',
        '- Страницы и основные сценарии',
        '- Структура проекта и используемые технологии',
        '',
        '## Запуск и обновление',
        '- Адрес тестовой и рабочей версии',
        '- Порядок запуска, обновления и резервного копирования',
        '',
        '## Доступы и поддержка',
        '- Доступы передаются отдельно безопасным способом',
        '- Домен, хостинг и контакты поддержки',
      ],
      checklistTitle: 'Чек-лист приёмки · 8 пунктов',
      checklist: [
        'Сверить согласованный объём и страницы.',
        'Проверить формы и доставку уведомлений.',
        'Пройти основные сценарии на телефоне и компьютере.',
        'Проверить ссылки, кнопки и ролевые доступы.',
        'Проверить заголовки, метаданные и карту сайта.',
        'Проверить согласие на обработку данных и политику.',
        'Убедиться, что создана резервная копия и описано восстановление.',
        'Получить исходный код, README, доступы и акт приёмки.',
      ],
      npdLabel: 'НПД',
      npdTitle: 'Пример расчёта НПД',
      npdDescription: 'Пример для оплаты 50 000 ₽ от организации или ИП:',
      npdFormula: '50 000 ₽ × 6% = 3 000 ₽ налога · 47 000 ₽ после НПД до прочих расходов.',
      npdNote: 'Иллюстрация, не налоговая консультация. Проверьте ставку и применимость режима для своей ситуации; чек формируется в приложении «Мой налог».',
    },
    leadStatusTracker: {
      kicker: 'ЗАЯВКА / СТАТУС',
      open: 'Проверить статус заявки',
      title: 'Статус обращения',
      intro: 'Введите номер заявки из подтверждения, например #OMSK-XXXX.',
      codeLabel: 'Номер заявки',
      codePlaceholder: '#OMSK-XXXX',
      submit: 'Проверить статус',
      checking: 'Запрашиваем статус…',
      invalid: 'Укажите номер формата #OMSK-XXXX.',
      notFound: 'Заявка с таким номером не найдена.',
      rateLimited: 'Слишком много проверок подряд. Попробуйте позже.',
      unavailable: 'Сервис статусов временно недоступен. Попробуйте позже.',
      unknown: 'Заявка найдена, статус уточняется. Проверьте позже.',
      stages: ['Заявка принята', 'Идёт разбор инженером', 'КП и прототип готовы'],
      progressLabel: 'Этап обработки заявки',
      close: 'Закрыть проверку статуса',
    },
    solutionFinder: {
      kicker: 'ПОДБОР РЕШЕНИЯ', title: 'С чего начать?', intro: 'Два ответа помогут выбрать стартовый формат и подготовить смету без лишних опций.', goal: 'Какая задача важнее?', goals: { leads: 'Получать заявки', company: 'Представить компанию', excel: 'Заменить Excel-учёт' },
      materials: 'Материалы готовы?', ready: 'Да, есть тексты и фото', help: 'Нужна помощь со структурой и текстом', recommendation: 'Рекомендуемый вариант', apply: 'Показать смету',
    },
    floatingEstimate: { label: 'Предварительная смета', project: 'Проект', total: 'Итого', days: 'Срок', expand: 'Развернуть смету', collapse: 'Свернуть смету', contact: 'Обсудить расчёт' },
    audit: {
      kicker: 'БЕСПЛАТНЫЙ ИНЖЕНЕРНЫЙ РАЗБОР', title: 'Сайт или Excel — разберём без обязательств',
      intro: 'Опишите задачу и оставьте контакт. Проверю структуру, сценарии или текущий учёт и предложу следующий практичный шаг.',
      taskLabel: 'Сайт или задача', taskPlaceholder: 'Ссылка на сайт или что сейчас неудобно в Excel',
      contactLabel: 'Контакт для ответа', contactPlaceholder: 'Телефон, адрес или имя в мессенджере',
      methodLabel: 'Предпочтительный канал (необязательно)',
      methodOptions: { none: 'Не важно', max: 'MAX', email: 'Email', telegram: 'Telegram' },
      consent: 'Согласен на обработку персональных данных по', policy: 'Политике конфиденциальности', submit: 'Запросить разбор', sending: 'Отправляю…',
      success: 'Заявка принята. Свяжусь с вами по указанному контакту.',
      logged: 'Заявка сохранена, но доставка не подтверждена. Для надёжности продублируйте обращение в MAX или по Email.',
      error: 'Не удалось отправить запрос. Можно связаться напрямую:',
      errorMax: 'Написать в MAX', errorEmail: 'Написать по Email',
      taskError: 'Опишите задачу хотя бы в нескольких словах.', contactError: 'Укажите контакт для ответа.', contactEmailError: 'Для Email укажите корректный адрес.', consentError: 'Подтвердите согласие на обработку данных.',
    },
    about: {
      kicker: '07 — ОБО МНЕ',
      title: 'Немного обо мне',
      location: 'Омск, Россия',
      avatarAlt: 'Портрет Владислава Булова',
      name: 'Владислав Булов',
      description: 'Я Владислав, независимый разработчик из Омска. Работаю удалённо с малым бизнесом по всей России: проектирую структуру, готовлю страницы для мобильных устройств, сопровождаю запуск и передаю исходники, доступы и инструкцию.',
      localPresence: 'Базируюсь в Омске: с местными заказчиками встречаюсь лично в центре города, с клиентами по всей России работаю удалённо с прозрачной фиксацией этапов.',
      techTitle: 'Технологии и подход',
      techDescription: 'Создаю сайт под задачи бизнеса, а не на типовом шаблоне. Выбираю стек, который удобно развивать и настраивать для поискового продвижения.',
      techGroups: [
        { label: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'PWA'] },
        { label: 'Backend & DB', items: ['Python (FastAPI)', 'PHP 8.1', 'PostgreSQL', 'MySQL'] },
        { label: 'Cloud & Ops', items: ['Docker', 'S3', 'REST API', 'SEO'] },
      ],
    },
    contact: {
      kicker: '09 — КОНТАКТЫ',
      title: 'Обсудим задачу?',
      intro: 'Основные каналы связи — MAX и Email. Telegram, WhatsApp и звонок — дополнительные способы связи.',
      maxAria: 'Открыть чат MAX',
      email: 'Написать на почту',
      honesty: 'Работаю как самозанятый. Выдаю чек. Оплата на карту или по СБП.',
      telegram: 'Написать в Telegram',
      telegramUnavailable: 'Ссылка на Telegram пока не указана',
      formKicker: '09 / ЗАЯВКА',
      formTitle: 'Удобнее оставить заявку?',
      formIntro: 'Укажите, куда вам удобнее ответить, и коротко опишите задачу.',
      form: {
        nameLabel: 'Имя',
        namePlaceholder: 'Ваше имя',
        nameRequired: 'Укажите имя.',
        nameTooLong: 'Имя должно быть короче 80 символов.',
        nameTooShort: 'Укажите имя — не короче двух символов.',
        contactLabel: 'Телефон, Email или ник в MAX',
        contactPlaceholder: 'Телефон, Email или @MAX',
        contactRequired: 'Оставьте телефон, Email или ник для связи.',
        emailContactRequired: 'Для ответа по Email укажите действующий адрес.',
        contactTooLong: 'Контакт должен быть короче 120 символов.',
        contactTooShort: 'Укажите телефон, Email или ник — не короче трёх символов.',
        preferredContactLabel: 'Предпочтительный способ связи',
        preferredContactOptions: { max: 'MAX', email: 'Email', telegram: 'Telegram', whatsapp: 'WhatsApp', call: 'Звонок' },
        messageLabel: 'Сообщение',
        messagePlaceholder: 'Коротко расскажите, что хотите обсудить',
        messageRequired: 'Напишите сообщение.',
        messageTooLong: 'Сообщение должно быть короче 500 символов.',
        messageTooShort: 'Сообщение должно содержать не менее 10 символов.',
        privacy: 'Имя, контакт и сообщение используются, чтобы ответить на обращение. Не указывайте паспортные, платёжные и другие чувствительные данные.',
        consentLead: 'Я согласен на обработку персональных данных в соответствии с',
        privacyPolicyLink: 'Политикой конфиденциальности',
        consentHint: 'Без согласия отправить заявку нельзя.',
        consentRequired: 'Чтобы отправить заявку, подтвердите согласие.',
        consentAccepted: 'Согласие на обработку персональных данных: принято',
        responseNote: 'После отправки вы увидите номер обращения. Обычно отвечаю в течение 2 часов по выбранному способу связи.',
        submit: 'Отправить заявку',
        sending: 'Отправляю заявку…',
        success: 'Заявка принята. Обычно отвечаю в течение двух часов по выбранному способу связи.',
        logged: 'Не удалось подтвердить доставку. Продублируйте обращение в MAX или по Email.',
        error: 'Не удалось отправить заявку. Выберите удобный способ связи:',
        errorEmail: 'Отправить на Email',
        errorWhatsapp: 'Написать в WhatsApp',
        errorTelegram: 'Написать в Telegram',
        errorMax: 'Написать в MAX',
      },
      privacyPolicy: {
        title: 'Политика обработки персональных данных',
        intro: 'Оператор: Владислав Булов, плательщик налога на профессиональный доход (самозанятый), г. Омск. Эта политика описывает обработку данных, отправленных через форму на сайте.',
        disclaimer: 'Информационный текст. Он не является юридической консультацией и перед публикацией должен быть проверен с учётом фактической настройки формы и сервисов.',
        sections: [
          { title: 'Какие данные и для чего', body: 'Форма собирает имя, Email или телефон/ник в мессенджере, предпочтительный способ связи и текст обращения, чтобы ответить на запрос и обсудить возможный заказ. Не отправляйте паспортные, медицинские, платёжные и другие чувствительные сведения.' },
          { title: 'Основание обработки', body: 'Данные из формы обрабатываются после того, как вы поставите отметку согласия и отправите заявку. Вы можете отозвать согласие или запросить доступ, исправление либо удаление данных по адресу tsf@chvladisl.ru или телефону +7 995 515-29-81, если их дальнейшее хранение не требуется по закону.' },
          { title: 'Доставка заявок', body: 'Форма передаёт имя, контакт, предпочтительный способ связи и сообщение для ответа. Если автоматическая доставка временно недоступна, сайт сообщает об этом и предлагает продублировать обращение через MAX или Email. При включённой интеграции копия заявки может дополнительно передаваться в Telegram. Технические записи об обработке хранятся в журналах хостинга.' },
          { title: 'Аналитика сайта', body: 'На сайте работает Яндекс.Метрика для статистики посещений. Сервис может обрабатывать сведения о действиях на сайте и технические данные устройства и браузера, включая данные cookie, согласно своим настройкам и документам. Оператору следует отдельно проверить требования к уведомлению и согласию для аналитики.' },
          { title: 'Сроки хранения и защита', body: 'Данные заявки используются для ответа и обсуждения заказа. Срок хранения технических записей зависит от настроек хостинга. Оператор принимает разумные меры для защиты данных от неправомерного доступа.' },
          { title: 'Обращения по данным', body: 'По вопросам обработки, для отзыва согласия или запроса на исправление и удаление данных свяжитесь с Владиславом Буловым: tsf@chvladisl.ru, +7 995 515-29-81.' },
        ],
        close: 'Закрыть политику',
      },
    },
    footer: {
      brand: 'Веб-разработчик · Омск и РФ',
      note: 'Собираю сайты и проверяю их вручную.',
      backTop: 'Наверх',
      backTopAria: 'Вернуться в начало страницы',
    },
  },
  en: {
    seo: {
      title: 'Website and CRM Development in Omsk and Across Russia — Vladislav Bulov',
      description: 'Websites, catalogs, and industry-specific CRM for businesses in Omsk and across Russia in 3–25 days. Contract and self-employed receipt; no prepayment up to RUB 25,000. Source code in Git.',
      ogDescription: 'Websites, catalogs, and industry-specific CRM for businesses in Omsk and across Russia in 3–25 days. Contract and self-employed receipt; no prepayment up to RUB 25,000. Source code in Git.',
    },
    language: { switchLabel: 'RU', linkLabel: 'Switch to Russian' },
    theme: { switchToDark: 'Switch to dark theme', switchToLight: 'Switch to light theme' },
    nav: {
      aria: 'Main navigation',
      home: 'Go to the top of the page',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      projects: 'Website examples',
      crm: 'B2B and CRM',
      pricing: 'Pricing',
      calculator: 'Calculator',
      contact: 'Contact',
      calculators: 'Calculators',
      process: 'How it works',
      benefits: 'What you get',
      about: 'About',
      whatsapp: 'Message on WhatsApp',
      max: 'Message on MAX',
    },
    hero: {
      eyebrow: 'Vladislav Bulov · Website and CRM development · Omsk and all of Russia',
      title: 'Websites and CRM for businesses in Omsk and across Russia —',
      titleAccentLead: 'with',
      titleAccent: ' contract-based payment',
      description: 'I launch websites and industry-specific CRM systems in 3–25 days. In-person meetings in Omsk and a proven remote process across Russia. Projects up to RUB 25,000 are paid for only after you review the finished work on a test domain.',
      directNote: 'Work directly with the developer, without account managers or unnecessary add-ons.',
      calculateCta: 'Calculate price in 30 sec',
      crmDemoCta: 'View live CRM demos',
      screenshotAlt: 'First-screen screenshot of the Lyumen photo studio website concept in Omsk',
      previewBadge: 'A website concept for a local business',
      trustBadges: [
        'Up to RUB 25,000 after review; above that, contract installments 30/70',
        'Written agreement and self-employed receipt',
        'Online consultation; in-person meetings available in Omsk',
        'Free consultation: in person in Omsk or online across Russia',
      ],
      dealLine: 'No prepayment up to RUB 25,000 · Written contract and receipt · Source in Git',
      crmRoles: { owner: 'Owner cabinet', manager: 'Manager screen', customer: 'Customer interface' },
      crmRoleDescriptions: {
        owner: 'Revenue trend, a break-even marker, and cash reconciliation in one demo view.',
        manager: 'Active orders with district, route or technician assignment, and current status.',
        customer: 'An example storefront for customers to place an order.',
      },
      crmRoleViews: {
        owner: {
          title: 'Owner dashboard',
          metrics: [
            { label: 'Revenue', value: 'Trend' },
            { label: 'Break-even point', value: 'Estimate' },
            { label: 'Cash control', value: 'Reconciliation' },
          ],
          chartTitle: 'Revenue trend',
          chartSample: 'Illustrative data · demo only',
          breakEvenLabel: 'Break-even point',
          note: 'Demo screen · no real business data',
        },
        manager: {
          title: 'Active orders',
          columns: ['District', 'Order', 'Route / technician', 'Status'],
          rows: [
            { district: 'Central', order: 'Order in progress', assignment: 'Route 01 · Tech 01', status: 'Assigned' },
            { district: 'Leninsky', order: 'New request', assignment: 'Route 02 · Tech 02', status: 'Waiting' },
            { district: 'Kirovsky', order: 'Order in progress', assignment: 'Route 03 · Tech 03', status: 'On route' },
          ],
          note: 'Sample rows · no customer data',
        },
        customer: {
          title: 'Place an order',
          intro: 'Choose a service and add order details',
          offers: ['Service catalog', 'Order details', 'Contact information'],
          action: 'Continue',
          note: 'Demo interface · example',
        },
      },
    },
    projects: {
      kicker: '06 — ENGINEERING PROJECTS & R&D',
      title: 'Engineering R&D and side projects',
      intro: 'Independent products and research prototypes. I test search engines, calculation formulas, and offline (PWA) workflows here, then apply validated approaches to commercial websites and client CRMs.',
      filterAria: 'Filter projects',
      filters: {
        all: 'All',
        calculators: 'Calculators & quizzes',
        pwa: 'PWA & offline',
        knowledge: 'Knowledge bases & SEO',
        'react-next': 'React / Next.js',
      },
      businessBenefitLabel: 'Business value:',
      allCount: (count) => `Showing all ${count} ${count === 1 ? 'project' : 'projects'}`,
      foundCount: (count) => `Found ${count} ${count === 1 ? 'project' : 'projects'}`,
      screenshotCaption: 'Actual project screenshot',
      openSite: 'Open project',
      openSiteAria: (title) => `Open project “${title}” in a new tab`,
      analyzeCase: 'Engineering breakdown',
      note: 'I also built a mobile app with offline content and an API. Details available on request.',
      items: {
        '01': {
          title: 'Clear Computer Guide (Понятный компьютер)',
          category: 'Website · reference guide',
          description: 'A computer-literacy guide with fast client-side search and reading progress saved on the device.',
          task: 'Create a clear structure for a computer literacy reference site.',
          solution: 'Built a client-side content index and search; reading progress is stored in LocalStorage.',
          result: 'This approach suits reference and learning sections where quick discovery and resuming on the same device matter.',
          businessBenefit: 'Helps visitors find answers sooner and return to interrupted reading.',
          engineeringFocus: 'CLIENT-SIDE SEARCH · LOCALSTORAGE',
          features: ['Client-side content indexing', 'Search across articles and sections', 'Reading progress stored in LocalStorage', 'Restore state on the same device'],
          imageAlt: 'Screenshot of the Russian-language Clear Computer Guide website and its article catalog',
          state: 'Screenshot of published website',
        },
        '02': {
          title: 'Woodworking Workshop (Столярная мастерская)',
          category: 'Website · knowledge base',
          description: 'A woodworking learning base with material filters and interactive knowledge-check quizzes.',
          task: 'Build a learning site where woodworkers can find lessons, projects, and reference materials.',
          solution: 'Organized materials by topic, added lesson filters, and introduced interactive quizzes to check understanding.',
          result: 'The pattern can support learning catalogs where users need to narrow material choices and reinforce what they have read.',
          businessBenefit: 'Makes it easier to choose relevant learning material and turn reading into a checkable learning flow.',
          engineeringFocus: 'FILTERS · INTERACTIVE QUIZZES',
          features: ['Topic-based material filters', 'Interactive knowledge-check quizzes', 'Related lessons and projects in one structure'],
          imageAlt: 'Screenshot of the Russian-language Woodworking Workshop learning site',
          state: 'Screenshot of published website',
        },
        '03': {
          title: 'Health in Nature’s Rhythm (Здоровье в ритме природы)',
          category: 'Website · reference guide',
          description: 'A health reference site built around Next.js page generation and semantic SEO structure.',
          task: 'Prepare a structured topic guide with dedicated pages for individual materials.',
          solution: 'Used Next.js static site generation, image optimization, and semantic SEO markup with attention to Core Web Vitals.',
          result: 'This can support content sites that need indexable pages and careful image delivery; no measured score is claimed.',
          businessBenefit: 'Builds a technical foundation for content indexing and comfortable browsing across devices.',
          engineeringFocus: 'NEXT.JS SSG · SEO · CORE WEB VITALS',
          features: ['Next.js static page generation', 'Next.js image optimization', 'Semantic page structure', 'Core Web Vitals considerations'],
          imageAlt: 'Screenshot of the Russian-language Health in Nature’s Rhythm homepage with a forest background',
          state: 'Screenshot of published website',
        },
        '04': {
          title: 'Clean Blueprint (Чистый чертёж)',
          category: 'Website · reference guide',
          description: 'A timber-building guide with a drawing catalog and practical calculation tools.',
          task: 'Bring drawings and calculations together in one clear tool for independent project planning.',
          solution: 'Separated calculations into modular TypeScript calculators with input validation and connected them to a drawing catalog.',
          result: 'This approach can be applied to industry catalogs where visitors move from a reference drawing to a calculation.',
          businessBenefit: 'Connects reference content with practical calculations, guiding users from selection toward estimation.',
          engineeringFocus: 'TYPESCRIPT · VALIDATION · DRAWING CATALOG',
          features: ['Modular TypeScript calculators', 'Input validation', 'Drawing catalog and reference materials', 'Calculation flows for timber structures'],
          imageAlt: 'Screenshot of the Russian-language Clean Blueprint homepage with projects, calculators, and reference materials',
          state: 'Screenshot of published website',
        },
        '05': {
          title: 'Courier Work Basics (Основы работы курьером)',
          category: 'Website · reference guide',
          description: 'A practical courier guide with PWA support and offline access to reference materials.',
          task: 'Create a practical introduction to courier work, from choosing a format to delivering orders safely.',
          solution: 'Configured a PWA approach with a service worker and cached materials for use without a network connection.',
          result: 'This pattern suits instructions and guides used on the move or with an unstable connection.',
          businessBenefit: 'Keeps instructions available offline without requiring a separate app-store release.',
          engineeringFocus: 'PWA · SERVICE WORKERS · OFFLINE CACHE',
          features: ['Installable PWA', 'Service worker for offline workflows', 'Cached materials available without a network', 'Reference sections organized around work stages'],
          imageAlt: 'Screenshot of the Russian-language Courier Work Basics homepage with delivery formats and a beginner route',
          state: 'Screenshot of published website',
        },
      },
    },
    visuals: {
      schematic: 'SCHEMATIC · NOT A SCREENSHOT',
      workshop: 'Workshop',
      lesson: 'LESSON · 08 MIN',
      blankSize: 'Marking a workpiece',
      progress: 'On-device progress',
      offline: 'available offline',
      website: 'Website',
      learningContent: 'learning content',
      readOnly: 'read only',
      app: 'App',
      natureBrand: 'IN NATURE’S RHYTHM',
      natureKicker: 'GUIDE · 9 TOPICS',
      natureTitle: 'Health in Nature’s Rhythm',
      natureTopics: ['Nutrition', 'Movement', 'Sleep'],
      natureNote: 'habits at your own pace',
      courierOrder: 'A TYPICAL ORDER',
      courierSteps: '5 STEPS',
      courierLabels: ['Collect', 'Plan route', 'Deliver'],
      courierFoot: ['checklist', 'safety', 'answers'],
      courierFormats: 'on foot · bicycle · e-bike',
      blueprintTitle: 'JOINT DETAIL',
      blueprintNote: 'DRAWINGS · CALCULATIONS · METHODS',
    },
    concepts: {
      kicker: '01 — WEBSITE EXAMPLES FOR YOUR BUSINESS',
      title: 'Commercial website prototypes for businesses',
      intro: 'These demos show ways to present services, catalogs, and booking flows. Scope and timing are agreed after we discuss your requirements.',
      cta: 'I want a website like this',
      openSite: 'View live example',
      comingSoon: 'Live example coming soon',
      previewConcept: 'View concept',
      whatsappMessage: (title) => `Hello! I like the ${title} concept and would like to discuss a similar website.`,
      note: 'Industry solutions shaped by Omsk business needs — easy to adapt to your city and region across Russia. These are demonstration concepts, not operating businesses.',
      items: {
        'beauty-salon': {
          title: 'Beauty salon',
          description: 'Clear prices, WhatsApp contact, and space for stylist profiles.',
          imageAlt: 'First-screen screenshot of the Atelier beauty salon website concept',
          stack: 'React · TypeScript · Vite · Tailwind CSS',
        },
        'auto-service': {
          title: 'Auto repair shop',
          description: 'Upfront repair estimates, approval at every step, and a clear warranty policy.',
          imageAlt: 'First-screen screenshot of an auto repair website concept with a diagnostic diagram',
          stack: 'React · TypeScript · Vite · Tailwind CSS',
        },
        'coffee-shop': {
          title: 'Coffee shop',
          description: 'Power outlets, Wi-Fi, and breakfast until noon — everyday details that matter.',
          imageAlt: 'First-screen screenshot of the Quiet Morning coffee shop website concept',
          stack: 'React · TypeScript · Vite · Tailwind CSS',
        },
        barbershop: {
          title: 'Britva i Lombard Barbershop',
          description: 'A bold dark hero, barbershop services, and a clear booking action.',
          imageAlt: 'Screenshot of the Britva i Lombard barbershop concept with a dark hero and booking button',
          stack: 'React · TypeScript · Vite · Tailwind CSS · React Router · LocalStorage',
        },
        'stolyarnaya-sloboda': {
          title: 'Stolyarnaya Sloboda',
          description: 'A catalog of handmade goods, Omsk makers, and custom orders.',
          imageAlt: 'Screenshot of the Stolyarnaya Sloboda concept with a woodworking shop and handmade goods',
          stack: 'React · TypeScript · Vite · Tailwind CSS · React Router · LocalStorage',
        },
        'lyumen-photo-studio': {
          title: 'Lyumen Photo Studio',
          description: 'An atmospheric photo studio concept with a portfolio and booking flow.',
          imageAlt: 'Screenshot of the Lyumen photo studio concept with a studio interior and booking action',
          stack: 'React · TypeScript · Vite · Tailwind CSS',
        },
        'hlebny-omsk': {
          title: 'Khlebny Omsk Bakery',
          description: 'A bakery and cake catalog with ordering and neighborhood locations.',
          imageAlt: 'Screenshot of the Khlebny Omsk bakery concept showing bread and baked goods',
          stack: 'React · TypeScript · Vite · Tailwind CSS · PHP 8.1+ · MySQL / MariaDB · PDO · JSON API · LocalStorage',
        },
        'velodvizh-omsk': {
          title: 'Velodvizh Omsk',
          description: 'A cycling parts catalog, component selection, and repair service booking.',
          imageAlt: 'Screenshot of the Velodvizh Omsk concept with a cycling products catalog and service booking',
          stack: 'React · TypeScript · Vite · Tailwind CSS · React Router · LocalStorage',
        },
        'siberian-master-55': {
          title: 'Apartment Renovation “Siberian Master 55”',
          description: 'Estimate calculator for apartments in Omsk, project examples, staged payments, and inquiries by email or MAX.',
          imageAlt: 'Screenshot of the live Siberian Master 55 renovation website with an estimate calculator and project examples',
        },
      },
    },
    pricing: {
      kicker: '04 — PRICING',
      title: 'Website and system development packages',
      intro: 'Clear starting prices, with scope and timing agreed in advance. I work remotely across Russia as a registered self-employed developer and provide a receipt.',
      groups: {
        websites: 'Websites for customer acquisition',
        systems: 'Automation systems and CRM',
      },
      select: 'Discuss this package',
      configure: 'Configure in calculator',
      guarantee: 'Estimates up to RUB 25,000 have no prepayment. Above that, payments are 30% after prototype approval and 70% after handoff under contract.',
      notes: [
        'Before development, we put the specification, timeline, and price in a contract. We agree on the structure and key flows first; prototype revisions before coding are included.',
        'At handoff, we sign an acceptance act. I provide a self-employed receipt and deliver the project ZIP, GitHub repository, and README guide. Bug fixes are free for 14 days after launch; new features are scoped separately.',
        'I’ll confirm the exact price after a short call or message — free of charge.',
        'In Omsk we can meet in person; clients elsewhere in Russia can join an online briefing.',
      ],
      plans: [
        {
          id: 'businessCard',
          kicker: '01 / START',
          title: 'Business card / Landing page',
          subtitle: 'For a quick search-ad launch and demand testing',
          price: 'from 12,000 RUB',
          features: [
            'A sales-page structure tailored to your services and offer.',
            'Mobile-ready layout and fast loading (Lighthouse 95+).',
            'Inquiry form with messenger and email notifications.',
            'Interactive directions map with a location pin and route.',
            'Basic SEO, meta tags, and analytics setup.',
            'Custom-domain setup and complete source handoff.',
          ],
          term: 'Typical timing: 3–5 business days',
        },
        {
          id: 'company',
          kicker: '02 / COMPANY',
          title: 'Company website (3–5 pages)',
          subtitle: 'For a complete presentation of your business, services, pricing, and portfolio',
          price: 'from 20,000 RUB',
          features: [
            'Up to five tailored pages: home, services, pricing, work examples, and contacts.',
            'Clear navigation, fast loading, and a responsive mobile layout.',
            'Lead forms with anti-spam protection and a 152-FZ consent notice.',
            'Maps, a messenger widget, and analytics goals on buttons.',
            'Regional SEO markup for Omsk or your city in Russia.',
            'Business email on your domain and repository handoff with instructions.',
          ],
          term: 'Typical timing: 5–8 business days',
        },
        {
          id: 'catalog',
          kicker: '03 / CATALOG',
          title: 'Multi-page website / Catalog',
          subtitle: 'For businesses with a wide range of products, equipment, or services',
          price: 'from 28,000 RUB',
          features: [
            'Smart catalog with instant search, attribute filters, and sorting.',
            'Detailed item pages with specifications, photo galleries, and an order button.',
            'Convenient cart (order list) with recalculated totals and item counts.',
            'Send the completed order instantly to a Telegram or MAX bot and by email.',
            'Visual admin panel to update prices, photos, and availability without code.',
            'Category SEO and automatic sitemap generation for search engines.',
            'Basic scraping protection and complete source handoff.',
          ],
          term: 'Typical timing: 8–12 business days',
        },
        {
          id: 'crm-basic',
          kicker: '04 / CRM START',
          title: 'Basic CRM / Lead tracking',
          subtitle: 'For replacing chaos across Excel sheets and shared work chats',
          price: 'from 39,000 RUB',
          features: [
            'A shared customer database with inquiry history, comments, and deal records.',
            'Configurable sales pipeline stages and task deadline tracking.',
            'Role-based access with separate screens for managers and staff.',
            'Instant Telegram bot alerts for new inquiries and status changes.',
            'Search, manager filters, and reports in a convenient format.',
            'Hosted on your server in Russia, with no monthly per-employee fee.',
          ],
          term: 'Typical timing: 10–14 business days',
        },
        {
          id: 'crm-erp',
          kicker: '05 / B2B & ERP',
          title: 'Industry B2B system, turnkey',
          subtitle: 'For manufacturing, service, and logistics companies with complex workflows',
          price: 'from 65,000 RUB',
          features: [
            'Engineering quote calculators, route calculations, or stock control.',
            'Auto-fill company details by tax ID and generate PDF invoices or contracts.',
            'Client or field-specialist portals with mobile access.',
            'Flexible role-based access (RBAC) and a log of employee actions.',
            'External API integrations and scheduled backups.',
            'Team onboarding, architecture documentation, and extended warranty support.',
          ],
          term: 'Typical timing: 15–25 business days',
        },
      ],
      extrasTitle: 'Need a non-standard integration (1C, MoySklad, online payments, or price parsing)?',
      extrasBody: 'Build an exact configuration in the calculator above or describe the task when you get in touch.',
      extrasAction: 'Go to the calculator',
    },
    benefits: {
      kicker: '05 — WHAT YOU GET',
      title: 'What you get',
      intro: 'A clear result, agreed terms, and direct communication with the person building your site.',
      summary: '5 ready B2B and CRM systems with live demos.',
      cards: [
        { title: 'RUB 0 monthly platform fee', body: 'The source code and rights are handed over to you. There is no platform subscription; hosting and domain are separate costs.', label: 'OWNERSHIP', comparison: { custom: 'One-time build · your code', platform: 'Builder · platform subscription' } },
        { title: 'Full handoff of rights and code', body: 'I hand over the source code and rights: GitHub Repo, ZIP archive, README instructions, and access credentials from the agreed checklist.', label: 'HANDOFF' },
        { title: 'Performance and mobile UX', body: 'I check key mobile flows and website performance. The target Lighthouse score is 95+.', label: 'LIGHTHOUSE 95+' },
        { title: '152-FZ, contract, and receipt', body: 'A written contract, payment by invoice or SBP, and an official self-employed receipt. I explain what data is collected and how it is handled, account for 152-FZ requirements, and host the website on servers in Russia. Bug fixes are included for 14 days after launch.', label: '152-FZ · RUSSIA' },
        { title: 'Direct work with the architect', body: 'Discuss the architecture, task, and changes directly, without intermediary managers.', label: 'DIRECT' },
      ],
    },
    process: {
      kicker: '03 — HOW IT WORKS',
      title: 'From the first conversation to handoff',
      intro: 'You know what is happening at each stage and when to expect a result.',
      steps: [
        { title: 'Discuss the task and agree on terms', text: 'We sign an agreement and fix the scope, timeline, and price.', artifact: 'Stage result · agreement, brief, and agreed estimate.' },
        { title: 'Build the website and share a test link', text: 'I build the site and show you a working version through a test link.', artifact: 'Stage result · working prototype on a test domain.' },
        { title: 'Revise based on your feedback', text: 'I make the agreed changes based on your comments.', artifact: 'Stage result · mobile and desktop versions checked.' },
        { title: 'Accept, pay, and receive the site', text: 'For estimates up to RUB 25,000, there is no prepayment; pay after reviewing the website on a test domain. Above RUB 25,000, pay 30% after prototype approval and 70% after handoff and review under contract. I hand over the source files and access.', artifact: 'Stage result · acceptance record, receipt, source code, access, and GitHub repository.' },
      ],
      caption: 'Up to RUB 25,000: no prepayment, pay after review on a test domain. Above RUB 25,000: 30/70 under contract.',
    },
    handover: {
      kicker: 'PROJECT HANDOFF',
      open: 'Preview the client handoff package',
      title: 'What the handoff package includes',
      intro: 'A sample of the documentation and checks that help the client accept and maintain the project.',
      close: 'Close handoff package',
      readmeTitle: 'Sample README.md structure',
      readmeLines: [
        '# Project: [name]',
        '',
        '## What is included',
        '- Pages and key user flows',
        '- Project structure and technologies',
        '',
        '## Run and update',
        '- Test and production URLs',
        '- Run, update, and backup instructions',
        '',
        '## Access and support',
        '- Access details are handed over through a separate secure channel',
        '- Domain, hosting, and support contacts',
      ],
      checklistTitle: 'Acceptance checklist · 8 items',
      checklist: [
        'Compare delivered scope and pages with the agreement.',
        'Test forms and notification delivery.',
        'Walk through key flows on phone and desktop.',
        'Check links, buttons, and role-based access.',
        'Check headings, metadata, and sitemap.',
        'Check the privacy notice and consent flow.',
        'Confirm a backup exists and recovery steps are documented.',
        'Receive source code, README, access, and acceptance record.',
      ],
      npdLabel: 'NPD',
      npdTitle: 'Russian self-employed tax example',
      npdDescription: 'Example for RUB 50,000 paid by a company or sole proprietor:',
      npdFormula: 'RUB 50,000 × 6% = RUB 3,000 tax · RUB 47,000 after NPD, before other costs.',
      npdNote: 'Illustrative only, not tax advice. Confirm the applicable rate and eligibility for your situation; the receipt is issued in the My Tax app.',
    },
    leadStatusTracker: {
      kicker: 'REQUEST / STATUS',
      open: 'Check request status',
      title: 'Request status',
      intro: 'Enter the request number shown in the confirmation, for example #OMSK-XXXX.',
      codeLabel: 'Request number',
      codePlaceholder: '#OMSK-XXXX',
      submit: 'Check status',
      checking: 'Checking status…',
      invalid: 'Enter a number in the #OMSK-XXXX format.',
      notFound: 'No request was found with that number.',
      rateLimited: 'Too many checks. Please try again later.',
      unavailable: 'The status service is temporarily unavailable. Please try again later.',
      unknown: 'The request was found, but its status is not available yet. Please check again later.',
      stages: ['Request received', 'Engineering review', 'Proposal and prototype ready'],
      progressLabel: 'Request processing stage',
      close: 'Close status checker',
    },
    solutionFinder: {
      kicker: 'SOLUTION FINDER', title: 'What should we start with?', intro: 'Two answers select a starting format and estimate without unnecessary options.', goal: 'What is the main goal?', goals: { leads: 'Bring in inquiries', company: 'Present the company', excel: 'Replace Excel tracking' },
      materials: 'Are materials ready?', ready: 'Yes, copy and photos are ready', help: 'Help with structure and copy', recommendation: 'Recommended option', apply: 'Show estimate',
    },
    floatingEstimate: { label: 'Preliminary estimate', project: 'Project', total: 'Total', days: 'Timeline', expand: 'Expand estimate', collapse: 'Collapse estimate', contact: 'Discuss estimate' },
    audit: {
      kicker: 'FREE ENGINEERING REVIEW', title: 'Website or spreadsheet — a practical review, no obligation',
      intro: 'Describe the task and leave a contact. I’ll review the structure, user flow, or current tracking and suggest a practical next step.',
      taskLabel: 'Website or task', taskPlaceholder: 'Website link or what is awkward in your spreadsheet',
      contactLabel: 'Contact for a reply', contactPlaceholder: 'Phone, email address, or messenger handle',
      methodLabel: 'Preferred channel (optional)',
      methodOptions: { none: 'No preference', max: 'MAX', email: 'Email', telegram: 'Telegram' },
      consent: 'I agree to personal data processing under the', policy: 'Privacy Policy', submit: 'Request a review', sending: 'Sending…',
      success: 'Request received. I’ll reply using the contact you provided.',
      logged: 'The request was logged, but delivery was not confirmed. For reliability, resend it through MAX or email.',
      error: 'Could not submit the request. You can contact me directly:',
      errorMax: 'Message on MAX', errorEmail: 'Email me',
      taskError: 'Please describe the task in a few words.', contactError: 'Add a contact for the reply.', contactEmailError: 'Enter a valid address when Email is selected.', consentError: 'Please consent to personal data processing.',
    },
    about: {
      kicker: '07 — ABOUT',
      title: 'A little about me',
      location: 'Omsk, Russia',
      avatarAlt: 'Portrait of Vladislav Bulov',
      name: 'Vladislav Bulov',
      description: 'I’m Vladislav, an independent developer based in Omsk. I work remotely with small businesses across Russia: I plan the structure, build for mobile use, support the launch, and hand over the source code, access, and instructions.',
      localPresence: 'I am based in Omsk: I meet local clients in the city center and work remotely with clients across Russia, with each project stage clearly agreed.',
      techTitle: 'Technology and approach',
      techDescription: 'I build for the business rather than relying on a generic template. I choose a stack that is easy to maintain and prepare for search visibility.',
      techGroups: [
        { label: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'PWA'] },
        { label: 'Backend & DB', items: ['Python (FastAPI)', 'PHP 8.1', 'PostgreSQL', 'MySQL'] },
        { label: 'Cloud & Ops', items: ['Docker', 'S3', 'REST API', 'SEO'] },
      ],
    },
    contact: {
      kicker: '09 — CONTACT',
      title: 'Let’s discuss your project',
      intro: 'My primary contact channels are MAX and email. Telegram, WhatsApp, and phone are additional options.',
      maxAria: 'Open MAX chat',
      email: 'Send an email',
      honesty: 'Registered as self-employed in Russia. Receipt provided. Payment by card or Faster Payments System.',
      telegram: 'Message on Telegram',
      telegramUnavailable: 'Telegram link has not been added yet',
      formKicker: '09 / PROJECT REQUEST',
      formTitle: 'Prefer to leave a request?',
      formIntro: 'Choose how you would like me to reply and briefly describe your project.',
      form: {
        nameLabel: 'Name',
        namePlaceholder: 'Your name',
        nameRequired: 'Please enter your name.',
        nameTooLong: 'Name must be fewer than 80 characters.',
        nameTooShort: 'Please enter a name with at least two characters.',
        contactLabel: 'Phone, email, or MAX handle',
        contactPlaceholder: 'Phone, email or @MAX',
        contactRequired: 'Please leave a phone number, email, or handle.',
        emailContactRequired: 'Enter a valid email address to receive an email reply.',
        contactTooLong: 'Contact must be fewer than 120 characters.',
        contactTooShort: 'Enter a phone number, email, or handle with at least three characters.',
        preferredContactLabel: 'Preferred contact method',
        preferredContactOptions: { max: 'MAX', email: 'Email', telegram: 'Telegram', whatsapp: 'WhatsApp', call: 'Phone call' },
        messageLabel: 'Project details',
        messagePlaceholder: 'Briefly describe what you would like to discuss',
        messageRequired: 'Please enter a message.',
        messageTooLong: 'Message must be fewer than 500 characters.',
        messageTooShort: 'Message must contain at least 10 characters.',
        privacy: 'Your name, contact details, and message are used only to reply. Do not include sensitive information.',
        consentLead: 'I consent to the processing of my personal data in accordance with the',
        privacyPolicyLink: 'Privacy Policy',
        consentHint: 'You must give consent before sending the request.',
        consentRequired: 'Please confirm consent to send your request.',
        consentAccepted: 'Personal data processing consent: accepted',
        responseNote: 'You will see a request number after sending. I usually reply within two hours through your selected contact method.',
        submit: 'Send request',
        sending: 'Sending request…',
        success: 'Your request was accepted. I usually reply within two hours through your selected contact method.',
        logged: 'Email delivery could not be confirmed. Please resend the request through MAX or email.',
        error: 'The request could not be sent. Choose a direct way to contact me:',
        errorEmail: 'Send by email',
        errorWhatsapp: 'Message on WhatsApp',
        errorTelegram: 'Message on Telegram',
        errorMax: 'Message on MAX',
      },
      privacyPolicy: {
        title: 'Personal Data Processing Policy',
        intro: 'Operator: Vladislav Bulov, self-employed taxpayer, Omsk, Russia. This policy describes how data submitted through the website form is handled.',
        disclaimer: 'Informational text, not legal advice. Before publishing, review it against the actual form and service configuration.',
        sections: [
          { title: 'Data collected and purpose', body: 'The form collects your name, email or phone/messenger handle, preferred contact method, and message so the operator can reply and discuss a potential project. Do not submit passport, medical, payment, or other sensitive information.' },
          { title: 'Legal basis', body: 'Form data is processed after you check the consent box and submit the request. You may withdraw consent or request access, correction, or deletion by emailing tsf@chvladisl.ru or calling +7 995 515-29-81, unless the law requires continued storage.' },
          { title: 'Request delivery', body: 'The form sends your name, contact details, preferred method, and message for a reply. If automatic delivery is temporarily unavailable, the site says so and offers MAX or email as a fallback. If the integration is enabled, a copy may also be sent to Telegram. Technical processing records are retained in the hosting logs.' },
          { title: 'Website analytics', body: 'The site uses Yandex Metrica for visit statistics. Depending on its settings and documentation, it may process site activity and technical device or browser data, including cookie data. The operator should separately verify applicable notice and consent requirements for analytics.' },
          { title: 'Retention and protection', body: 'Request data is used to reply and discuss a project. Technical processing records are retained according to hosting settings. The operator takes reasonable steps to protect the data from unauthorized access.' },
          { title: 'Contact about your data', body: 'For questions, consent withdrawal, or requests to correct or delete data, contact Vladislav Bulov at tsf@chvladisl.ru or +7 995 515-29-81.' },
        ],
        close: 'Close policy',
      },
    },
    footer: {
      brand: 'Web developer · Omsk & Russia',
      note: 'I build websites and check them manually.',
      backTop: 'Back to top',
      backTopAria: 'Return to the top of the page',
    },
  },
};
