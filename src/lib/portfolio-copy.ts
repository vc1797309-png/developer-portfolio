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
  };
  projects: {
    kicker: string;
    title: string;
    intro: string;
    filterAria: string;
    filters: Record<string, string>;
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
    select: string;
    configure: string;
    guarantee: string;
    notes: string[];
    plans: PricingPlan[];
    extrasTitle: string;
    extras: { title: string; items: string[] }[];
    extrasNote: string;
  };
  benefits: {
    kicker: string;
    title: string;
    intro: string;
    items: string[];
    summary: string;
  };
  process: {
    kicker: string;
    title: string;
    intro: string;
    steps: { title: string; text: string; detail?: string }[];
    caption: string;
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
      title: 'Сайты и CRM для бизнеса в Омске — Владислав Булов',
      description: 'Сайты и CRM для бизнеса в Омске: прозрачная смета, условия оплаты по договору, исходный код и передача доступов напрямую от разработчика.',
      ogDescription: 'Сайты и CRM для бизнеса в Омске: понятная структура, заявка до запуска и оплата только после принятия результата.',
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
      eyebrow: 'Владислав Булов · Создание сайтов в Омске',
      title: 'Сайт или CRM для бизнеса в Омске за 3–25 дней —',
      titleAccentLead: 'с прозрачной оплатой',
      titleAccent: ' по договору',
      description: 'Запускаю сайты и отраслевые CRM для бизнеса в Омске. Не платите за "кота в мешке": протестируйте готовые рабочие прототипы прямо в браузере, а сайты до 25 000 ₽ оплачивайте только после полной приёмки результата',
      directNote: 'Общаетесь напрямую с разработчиком, без менеджеров и навязанных допуслуг',
      calculateCta: 'Рассчитать стоимость за 30 сек',
      crmDemoCta: 'Смотреть живые демо CRM',
      screenshotAlt: 'Скриншот первого экрана концепта фотостудии «Люмен» в Омске',
      previewBadge: 'Пример сайта для локального бизнеса',
      trustBadges: [
        'До 25 000 ₽ — оплата после проверки; выше — по договору 30/70',
        'Официально: договор и чек самозанятого',
        'Бесплатная консультация в Омске или онлайн',
      ],
    },
    projects: {
      kicker: '06 — ДРУГИЕ ПРОЕКТЫ',
      title: 'Мои другие проекты и пет-проекты',
      intro: 'Пять справочников и баз знаний показывают, как я проектирую структуру, поиск и удобную работу с материалами.',
      filterAria: 'Фильтр проектов',
      filters: {
        all: 'Все проекты',
        sites: 'Сайты',
        react: 'React',
        nextjs: 'Next.js',
        typescript: 'TypeScript',
        'html-css': 'HTML / CSS',
        javascript: 'JavaScript',
      },
      allCount: (count) => count === 1 ? 'Показан 1 проект' : `Показаны все ${count} ${projectNoun(count)}`,
      foundCount: (count) => `Найдено ${count} ${projectNoun(count)}`,
      screenshotCaption: 'Реальный скриншот проекта',
      openSite: 'Открыть сайт',
      openSiteAria: (title) => `Открыть сайт «${title}» в новой вкладке`,
      analyzeCase: 'Разобрать кейс',
      note: 'Также делал мобильное приложение с офлайн-контентом и API — детали по запросу.',
      items: {
        '01': {
          title: 'Понятный компьютер',
          category: 'Сайт · справочник',
          description: 'Русскоязычный гид по компьютерной грамотности: каталог тем, статьи и поиск по материалам.',
          task: 'Сделать русскоязычный справочник, в котором начинающий пользователь быстро найдёт ответ по компьютерной грамотности.',
          solution: 'Собрал каталог тем, статьи, поиск по материалам и словарь; добавил сохранение прогресса и личных терминов на устройстве.',
          result: 'Опубликованная версия доступна по ссылке; главная страница и материалы справочника открыты без входа.',
          features: [
            'Поиск по статьям, темам и терминам',
            'Каталог с фильтрацией по разделам',
            'Словарь с поиском и алфавитной навигацией',
            'Личный словарь сохранённых понятий',
            'Локальное сохранение прогресса и результатов квизов',
          ],
          imageAlt: 'Скриншот сайта «Понятный компьютер» с каталогом справочных материалов',
          state: 'Скриншот опубликованного сайта',
        },
        '02': {
          title: 'Столярная мастерская',
          category: 'Сайт · база знаний',
          description: 'Материалы о столярном деле: уроки, планы проектов, справочник пород древесины, глоссарий и безопасность.',
          task: 'Собрать учебный сайт, где столяр найдёт уроки, планы проектов и проверенные справочные материалы.',
          solution: 'Связал тематические разделы, уроки, проекты, справочник древесины, глоссарий и материалы по безопасности; добавил фильтры и сохранение прогресса.',
          result: 'Опубликованная версия доступна по ссылке и служит источником контента для мобильного приложения.',
          features: [
            'Общий поиск по урокам, проектам, породам и глоссарию',
            'Фильтры уроков по теме, уровню и длительности',
            'Планы проектов с материалами и этапами сборки',
            'Чек-листы инструмента с сохранением на устройстве',
            'Локальный прогресс уроков и проектов',
            'Квизы и интерактивные проверки',
          ],
          imageAlt: 'Скриншот сайта «Столярная мастерская» с учебными материалами',
          state: 'Скриншот опубликованного сайта',
        },
        '03': {
          title: 'Здоровье в ритме природы',
          category: 'Сайт · справочник',
          description: 'Справочник о здоровом образе жизни: питание, завтрак, бег и восстановление, гимнастика, спина, сон, ходьба и полезные привычки.',
          task: 'Собрать спокойный справочник о движении, питании и повседневных привычках.',
          solution: 'Организовал девять тематических обзоров и полных статей — от питания и бега до сна, ходьбы и упражнений для спины.',
          result: 'Публичная версия открывается по ссылке; на карточке показан скриншот её главной страницы.',
          features: [
            'Девять тематических разделов',
            'Краткие обзоры и полные тексты статей',
            'Материалы о питании, движении, сне и привычках',
            'Навигация от темы к связанному материалу',
          ],
          imageAlt: 'Скриншот главной страницы сайта «Здоровье в ритме природы» с лесным фоном и заголовком',
          state: 'Скриншот опубликованного сайта',
        },
        '04': {
          title: 'Чистый чертёж',
          category: 'Сайт · справочник',
          description: 'Справочник по плотницкому делу для частных застройщиков: чертежи, калькуляторы и база знаний о крышах, лестницах, беседках и полах.',
          task: 'Собрать практический справочник по плотницкому делу с типовыми проектами, расчётами и строительными материалами.',
          solution: 'Объединил каталог проектов, базу знаний и калькуляторы кубатуры пиломатериала, стропил, лестницы и лаг пола.',
          result: 'Публичная версия открывается по ссылке; на карточке показан скриншот главной страницы.',
          features: [
            'Каталог типовых проектов с размерами',
            'Расчёт кубатуры пиломатериала',
            'Калькуляторы стропил, лестницы и лаг пола',
            'База знаний с типовыми узлами',
            'Быстрые переходы к частым расчётам',
          ],
          imageAlt: 'Скриншот главной страницы «Чистый чертёж» с каталогом проектов, калькуляторами и базой знаний',
          state: 'Скриншот опубликованного сайта',
        },
        '05': {
          title: 'Основы работы курьером',
          category: 'Сайт · справочник',
          description: 'Справочник: форматы работы, подготовка к смене, типичный заказ, маршрут, эффективность и библиотека знаний.',
          task: 'Дать начинающему курьеру цельный справочник — от выбора формата работы до безопасной доставки заказа.',
          solution: 'Собрал описание форматов работы, чек-лист первой смены, этапы заказа, советы по эффективности, библиотеку знаний и ответы на частые вопросы.',
          result: 'Публичная версия доступна по ссылке; карточка показывает скриншот главной страницы.',
          features: [
            'Три формата: пешком, велосипед и электровелосипед',
            'Чек-лист подготовки к первой смене',
            'Пошаговая схема типичного заказа',
            'Советы по маршруту, времени и безопасности',
            'Библиотека знаний и FAQ для новичков',
            'Установка сайта как PWA',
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
      title: 'Посмотрите, как может выглядеть ваш сайт. Готовые решения для ниш Омска',
      intro: 'Любой из этих примеров я могу адаптировать под ваш бизнес за 4–5 дней: поставлю ваши фото, прайс, адрес и форму записи.',
      cta: 'Хочу такой же сайт',
      openSite: 'Смотреть живой пример',
      comingSoon: 'Живой пример скоро появится',
    previewConcept: 'Посмотреть концепт',
      whatsappMessage: (title) => `Здравствуйте! Понравился концепт «${title}», хочу обсудить похожий сайт.`,
      note: 'Это демонстрационные концепты, а не действующие компании. Содержание адаптирую под ваш бизнес.',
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
      intro: 'Понятные стартовые цены, согласованные объём и сроки. Работаю как самозанятый, выдаю чек.',
      select: 'Обсудить тариф',
      configure: 'Настроить в калькуляторе',
      guarantee: 'Если итоговая смета не превышает 25 000 ₽ — предоплаты нет. Для суммы выше 25 000 ₽ — 30% после прототипа и 70% после сдачи по договору.',
      notes: [
        'До начала разработки фиксируем ТЗ, сроки и стоимость в договоре. Структуру и сценарии согласуем заранее; правки прототипа до старта кода входят в стоимость.',
        'При сдаче подписываем акт приёмки, выдаю чек самозанятого и передаю ZIP-архив, репозиторий GitHub и README-инструкцию. 14 дней после запуска бесплатно исправляю баги; новый функционал согласуем отдельно.',
        'Точную цену назову после короткого созвона или переписки — бесплатно.',
      ],
      plans: [
        {
          id: 'businessCard',
          kicker: '01 / СТАРТ',
          title: 'Сайт-визитка / Лендинг',
          price: 'от 12 000 ₽',
          features: ['1 страница для рекламы в Яндексе и 2ГИС', 'Адаптация под телефоны', 'Базовое SEO', 'Заявки в мессенджеры'],
          term: 'Срок: 3–5 рабочих дней',
        },
        {
          id: 'company',
          kicker: '02 / КОМПАНИЯ',
          title: 'Сайт компании (3–5 страниц)',
          price: 'от 20 000 ₽',
          features: ['3–5 страниц: услуги, прайс, портфолио и контакты', 'Мобильная версия', 'Форма заявок и карта включены'],
          term: 'Срок: 5–8 рабочих дней',
        },
        {
          id: 'catalog',
          kicker: '03 / КАТАЛОГ',
          title: 'Многостраничный сайт / Каталог',
          price: 'от 28 000 ₽',
          features: ['Фильтры, поиск и карточки товаров или услуг', 'Админ-панель включена', 'Заявки, карта и региональное SEO'],
          term: 'Срок: 8–12 рабочих дней',
        },
        {
          id: 'crm-basic',
          kicker: '04 / CRM СТАРТ',
          title: 'Базовая CRM / Учёт заявок',
          price: 'от 39 000 ₽',
          features: ['База клиентов, статусы и роли сотрудников', 'Telegram-бот и админ-панель', 'Замена Excel без ежемесячной платы за пользователей'],
          term: 'Срок: 10–14 рабочих дней',
        },
        {
          id: 'crm-erp',
          kicker: '05 / B2B И ERP',
          title: 'Отраслевая B2B-система под ключ',
          price: 'от 65 000 ₽',
          features: ['Калькуляторы смет и складской учёт', 'RBAC, PDF и счета по ИНН', 'API-интеграции (DaData, Telegram) и кабинеты клиентов', 'Окупается за 4–6 месяцев по сравнению с арендой облачных CRM на команду от 5 человек'],
          term: 'Срок: 15–25 рабочих дней',
        },
      ],
      extrasTitle: 'Что ещё можно добавить на сайт по вашему запросу',
      extras: [
        {
          title: 'Маркетинг и локальное SEO',
          items: [
            'Базовое и региональное SEO для поиска',
            'Подключение Яндекс.Метрики',
            'Карта Яндекс или 2ГИС с меткой и маршрутом',
            'Структура и тексты с нуля под ваш бизнес',
          ],
        },
        {
          title: 'Конверсия и автоматизация',
          items: [
            'Квиз или калькулятор для клиентов',
            'Приём заявок на Email и связь через MAX',
            'Мгновенный поиск, фильтры по тегам и словарь',
          ],
        },
        {
          title: 'Инфраструктура и код',
          items: [
            'Перенос на ваш домен и настройка корпоративной почты',
            'Установка сайта как мобильного приложения (PWA)',
            'Переключатель светлой и тёмной темы',
            'Ускорение загрузки действующего сайта',
            'Русская и английская версии сайта',
          ],
        },
      ],
      extrasNote: 'Нужные функции обсудим перед стартом — подскажу, что действительно пригодится вашему бизнесу, а на чём можно сэкономить.',
    },
    benefits: {
      kicker: '05 — ЧТО ВЫ ПОЛУЧИТЕ',
      title: 'Что вы получите',
      intro: 'Понятный результат, заранее согласованные условия и связь напрямую с исполнителем.',
      items: [
        'Быстрая мобильная версия: оптимизирую изображения и проверяю ключевые страницы на телефоне.',
        'Проверка основных сценариев: убеждаюсь, что клиент может найти нужное и отправить заявку.',
        'Заявки на Email и связь через MAX; Telegram и WhatsApp — дополнительные каналы.',
        'Безопасная сделка по договору: оплата на счёт или по СБП с выдачей официального чека самозанятого для бухгалтерии.',
        'Полная автономность: после сдачи вы получаете исходный код, все доступы и понятную пошаговую инструкцию, как самостоятельно менять цены и фото.',
        '14 дней после запуска исправляю ошибки без дополнительной оплаты.',
      ],
      summary: '5 готовых B2B-систем и CRM с живым демо.',
    },
    process: {
      kicker: '03 — КАК ПРОХОДИТ РАБОТА',
      title: 'Как проходит работа: от задачи до сдачи',
      intro: 'Вы понимаете, что происходит на каждом этапе и когда ждать результат.',
      steps: [
        { title: 'Обсуждение задачи и фиксация условий', text: 'Обсуждаем задачу, заключаем договор и фиксируем объём работ, сроки и цену.' },
        { title: 'Сборка сайта и тестовая ссылка', text: 'Собираю сайт и показываю готовую рабочую версию на тестовой ссылке.' },
        { title: 'Правки по вашим комментариям', text: 'Вношу согласованные правки по вашим комментариям.' },
        { title: 'Оплата и передача сайта', text: 'Если итоговая смета до 25 000 ₽ включительно — предоплаты нет, оплата после проверки сайта на тестовом домене. Для суммы выше — 30% после утверждения прототипа и 70% после сдачи и проверки, по договору. Передаю исходники и доступы.' },
      ],
      caption: 'До 25 000 ₽ включительно — без предоплаты, после проверки на тестовом домене. Выше 25 000 ₽ — 30/70 по договору.',
    },
    about: {
      kicker: '07 — ОБО МНЕ',
      title: 'Немного обо мне',
      location: 'Омск, Россия',
      avatarAlt: 'Портрет Владислава Булова',
      name: 'Владислав Булов',
      description: 'Я Владислав, разработчик из Омска. Помогаю малому и микробизнесу превратить задачи клиентов в понятный сайт: продумываю структуру, готовлю страницы под мобильный сценарий и сопровождаю запуск. Передаю доступы и инструкцию; без ежемесячной платы за конструктор.',
      localPresence: 'Работаю в Омске: при необходимости встретимся лично в центре города, разберём ваши текущие таблицы или процессы и на месте прикинем структуру будущего сайта.',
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
        contactPlaceholder: '+7 999 123-45-67, email или @username',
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
        privacy: 'Имя, контакт (включая Email) и сообщение используются для ответа. При отсутствии SMTP заявка записывается в журнал сервера. Не указывайте чувствительные данные.',
        consentLead: 'Я согласен на обработку персональных данных в соответствии с',
        privacyPolicyLink: 'Политикой конфиденциальности',
        consentHint: 'Без согласия отправить заявку нельзя.',
        consentRequired: 'Чтобы отправить заявку, подтвердите согласие.',
        consentAccepted: 'Согласие на обработку персональных данных: принято',
        responseNote: 'Заявка сразу уходит мне на рабочую почту — отвечу в течение 2 часов или свяжусь в MAX по вашему номеру.',
        submit: 'Отправить заявку',
        sending: 'Отправляю заявку…',
        success: 'Заявка принята. Отвечу в течение двух часов или свяжусь с вами в MAX.',
        logged: 'Заявка записана на сервере. Если ответа не будет, напишите мне в MAX или на Email.',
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
          { title: 'Доставка заявок', body: 'Форма передаёт имя, контакт, предпочитаемый способ связи и сообщение серверу сайта. При настроенном SMTP-соединении сервер отправляет письмо на рабочую почту; если SMTP ещё не настроен, заявка записывается в журнал сервера. При отдельной настройке Telegram заявка может дополнительно отправляться через Telegram Bot API.' },
          { title: 'Аналитика сайта', body: 'На сайте работает Яндекс.Метрика для статистики посещений. Сервис может обрабатывать сведения о действиях на сайте и технические данные устройства и браузера, включая данные cookie, согласно своим настройкам и документам. Оператору следует отдельно проверить требования к уведомлению и согласию для аналитики.' },
          { title: 'Сроки хранения и защита', body: 'Данные заявки используются только для ответа и обсуждения заказа. Если SMTP не настроен, заявка попадает в журнал сервера; сроки хранения технических журналов зависят от настроек хостинга. Оператор принимает разумные меры для защиты данных от неправомерного доступа.' },
          { title: 'Обращения по данным', body: 'По вопросам обработки, для отзыва согласия или запроса на исправление и удаление данных свяжитесь с Владиславом Буловым: tsf@chvladisl.ru, +7 995 515-29-81.' },
        ],
        close: 'Закрыть политику',
      },
    },
    footer: {
      brand: 'Веб-разработчик · Омск',
      note: 'Собираю сайты и проверяю их вручную.',
      backTop: 'Наверх',
      backTopAria: 'Вернуться в начало страницы',
    },
  },
  en: {
    seo: {
      title: 'Websites and CRM for Omsk Businesses — Vladislav Bulov',
      description: 'Websites and CRM for Omsk businesses: a clear estimate, contract payment terms, source code, and access handoff directly from the developer.',
      ogDescription: 'Websites and CRM for Omsk businesses with clear scope, mobile-ready pages, and payment only after acceptance.',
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
      eyebrow: 'Vladislav Bulov · Website design and development in Omsk',
      title: 'A website or CRM for your Omsk business in 3–25 days —',
      titleAccentLead: 'clear payment terms',
      titleAccent: ' in the contract',
      description: 'I launch websites and industry-specific CRMs for Omsk businesses. No paying for an unknown result: test working prototypes in your browser, and pay for websites up to RUB 25,000 only after full acceptance.',
      directNote: 'Work directly with the developer, without account managers or unnecessary add-ons.',
      calculateCta: 'Calculate price in 30 sec',
      crmDemoCta: 'View live CRM demos',
      screenshotAlt: 'First-screen screenshot of the Lyumen photo studio website concept in Omsk',
      previewBadge: 'A website concept for a local business',
      trustBadges: [
        'Up to RUB 25,000 after review; above that, contract installments 30/70',
        'Written agreement and self-employed receipt',
        'Free consultation in Omsk or online',
      ],
    },
    projects: {
      kicker: '06 — OTHER PROJECTS',
      title: 'Other projects and side projects',
      intro: 'Five reference guides and knowledge bases show how I organize information, search, and practical learning materials.',
      filterAria: 'Filter projects',
      filters: {
        all: 'All projects',
        sites: 'Websites',
        react: 'React',
        nextjs: 'Next.js',
        typescript: 'TypeScript',
        'html-css': 'HTML / CSS',
        javascript: 'JavaScript',
      },
      allCount: (count) => `Showing all ${count} ${count === 1 ? 'project' : 'projects'}`,
      foundCount: (count) => `Found ${count} ${count === 1 ? 'project' : 'projects'}`,
      screenshotCaption: 'Actual project screenshot',
      openSite: 'Open website',
      openSiteAria: (title) => `Open “${title}” in a new tab`,
      analyzeCase: 'View case study',
      note: 'I also built a mobile app with offline content and an API. Details available on request.',
      items: {
        '01': {
          title: 'Clear Computer Guide (Понятный компьютер)',
          category: 'Website · reference guide',
          description: 'A Russian-language computer literacy guide with topic sections, articles, and search.',
          task: 'Create a clear structure for a computer literacy reference site.',
          solution: 'Organized the sections, search, and content filters, then checked the main navigation flows.',
          result: 'The published version is available at the project link; the homepage and guide materials are open without signing in.',
          imageAlt: 'Screenshot of the Russian-language Clear Computer Guide website and its article catalog',
          state: 'Screenshot of published website',
        },
        '02': {
          title: 'Woodworking Workshop (Столярная мастерская)',
          category: 'Website · knowledge base',
          description: 'A Russian-language woodworking resource with lessons, project plans, a wood species guide, glossary, and safety information.',
          task: 'Build a learning site where woodworkers can find lessons, projects, and reference materials.',
          solution: 'Connected topic sections, lessons, project plans, a wood guide, a glossary, and safety materials.',
          result: 'The published version is available at the project link and serves as the content source for a companion mobile app.',
          imageAlt: 'Screenshot of the Russian-language Woodworking Workshop learning site',
          state: 'Screenshot of published website',
        },
        '03': {
          title: 'Health in Nature’s Rhythm (Здоровье в ритме природы)',
          category: 'Website · reference guide',
          description: 'A Russian-language healthy-living guide covering nutrition, breakfast, running and recovery, mobility, back care, sleep, walking, and habits.',
          task: 'Bring introductory material about nutrition, movement, sleep, and healthy habits together.',
          solution: 'The provided HTML page links short introductions to full articles across nine topics.',
          result: 'The public site is available at its live link; this card shows its homepage screenshot.',
          imageAlt: 'Screenshot of the Russian-language Health in Nature’s Rhythm homepage with a forest background',
          state: 'Screenshot of published website',
        },
        '04': {
          title: 'Clean Blueprint (Чистый чертёж)',
          category: 'Website · reference guide',
          description: 'A Russian-language carpentry guide for home builders, with drawings, calculators, and reference materials about roofs, stairs, gazebos, and floors.',
          task: 'Create a practical guide to timber construction for independent projects.',
          solution: 'Combined a project catalog, material and structure calculators, and a knowledge base with terms and diagrams.',
          result: 'The public site is available at its live link; this card shows its homepage screenshot.',
          imageAlt: 'Screenshot of the Russian-language Clean Blueprint homepage with projects, calculators, and reference materials',
          state: 'Screenshot of published website',
        },
        '05': {
          title: 'Courier Work Basics (Основы работы курьером)',
          category: 'Website · reference guide',
          description: 'A Russian-language guide to work formats, shift preparation, a typical order, routes, efficiency, and practical reference materials.',
          task: 'Create a practical introduction to courier work, from choosing a format to delivering orders safely.',
          solution: 'The HTML site includes a checklist, order stages, tips, delivery myths, and answers to common questions.',
          result: 'The public site is available at its live link; this card shows its homepage screenshot.',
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
      title: 'See what your website could look like. Ready-made concepts for Omsk businesses',
      intro: 'I can adapt any of these examples to your business in 4–5 days, with your photos, prices, address, and booking form.',
      cta: 'I want a website like this',
      openSite: 'View live example',
      comingSoon: 'Live example coming soon',
      previewConcept: 'View concept',
      whatsappMessage: (title) => `Hello! I like the ${title} concept and would like to discuss a similar website.`,
      note: 'These are demonstration concepts, not operating businesses. I’ll adapt the content to your business.',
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
      intro: 'Clear starting prices, with the scope and timeline agreed in advance. Registered as self-employed in Russia; receipt provided.',
      select: 'Discuss this package',
      configure: 'Configure in calculator',
      guarantee: 'Estimates up to RUB 25,000 have no prepayment. Above that, payments are 30% after prototype approval and 70% after handoff under contract.',
      notes: [
        'Before development, we put the specification, timeline, and price in a contract. We agree on the structure and key flows first; prototype revisions before coding are included.',
        'At handoff, we sign an acceptance act. I provide a self-employed receipt and deliver the project ZIP, GitHub repository, and README guide. Bug fixes are free for 14 days after launch; new features are scoped separately.',
        'I’ll confirm the exact price after a short call or message — free of charge.',
      ],
      plans: [
        {
          id: 'businessCard',
          kicker: '01 / START',
          title: 'Business card / Landing page',
          price: 'from 12,000 RUB',
          features: ['One page for Yandex and 2GIS ads', 'Mobile-responsive layout', 'Basic SEO', 'Messenger inquiry buttons'],
          term: 'Typical timing: 3–5 business days',
        },
        {
          id: 'company',
          kicker: '02 / COMPANY',
          title: 'Company website (3–5 pages)',
          price: 'from 20,000 RUB',
          features: ['3–5 pages: services, pricing, portfolio, and contacts', 'Mobile version', 'Inquiry form and map included'],
          term: 'Typical timing: 5–8 business days',
        },
        {
          id: 'catalog',
          kicker: '03 / CATALOG',
          title: 'Multi-page website / Catalog',
          price: 'from 28,000 RUB',
          features: ['Filters, search, and product or service cards', 'Admin panel included', 'Inquiries, map, and regional SEO'],
          term: 'Typical timing: 8–12 business days',
        },
        {
          id: 'crm-basic',
          kicker: '04 / CRM START',
          title: 'Basic CRM / Lead tracking',
          price: 'from 39,000 RUB',
          features: ['Customer database, statuses, and staff roles', 'Telegram bot and admin panel', 'Replaces Excel without per-user monthly fees'],
          term: 'Typical timing: 10–14 business days',
        },
        {
          id: 'crm-erp',
          kicker: '05 / B2B & ERP',
          title: 'Industry B2B system, turnkey',
          price: 'from 65,000 RUB',
          features: ['Estimate calculators and inventory tracking', 'RBAC, PDFs, and invoices by tax ID', 'DaData and Telegram API integrations with customer accounts', 'Can pay back in 4–6 months compared with cloud CRM rental for teams of 5 or more'],
          term: 'Typical timing: 15–25 business days',
        },
      ],
      extrasTitle: 'What else can be added to your website on request',
      extras: [
        {
          title: 'Marketing & local SEO',
          items: [
            'Basic and regional SEO',
            'Connect Yandex Metrica',
            'Yandex or 2GIS map with a pin and route',
            'Website structure and copy written for your business',
          ],
        },
        {
          title: 'Conversion & automation',
          items: [
            'A quiz or calculator for customers',
            'Receive requests by email and contact clients on MAX',
            'Instant search, tag filters, and glossary',
          ],
        },
        {
          title: 'Infrastructure & code',
          items: [
            'Move to your domain and configure business email',
            'Installable Progressive Web App (PWA)',
            'Light and dark theme switcher',
            'Speed up an existing website',
            'Russian and English versions',
          ],
        },
      ],
      extrasNote: 'We’ll discuss the right features before work starts. I’ll suggest what will help your business and where you can save.',
    },
    benefits: {
      kicker: '05 — WHAT YOU GET',
      title: 'What you get',
      intro: 'A clear result, agreed terms, and direct communication with the person building your site.',
      items: [
        'Fast mobile pages: I optimize images and check key pages on a phone.',
        'Core user flows checked: customers can find what they need and submit an inquiry.',
        'Inquiries go to email and MAX, with Telegram and WhatsApp as alternatives.',
        'Safe written agreement: payment by bank transfer or Faster Payments System, with an official self-employed receipt for bookkeeping.',
        'Full autonomy: at handoff, you receive the source code, all access, and clear step-by-step instructions for changing prices and photos.',
        'For 14 days after launch, I fix bugs at no extra charge.',
      ],
      summary: '5 ready B2B and CRM systems with live demos.',
    },
    process: {
      kicker: '03 — HOW IT WORKS',
      title: 'From the first conversation to handoff',
      intro: 'You know what is happening at each stage and when to expect a result.',
      steps: [
        { title: 'Discuss the task and agree on terms', text: 'We sign an agreement and fix the scope, timeline, and price.' },
        { title: 'Build the website and share a test link', text: 'I build the site and show you a working version through a test link.' },
        { title: 'Revise based on your feedback', text: 'I make the agreed changes based on your comments.' },
        { title: 'Accept, pay, and receive the site', text: 'For estimates up to RUB 25,000, there is no prepayment; pay after reviewing the website on a test domain. Above RUB 25,000, pay 30% after prototype approval and 70% after handoff and review under contract. I hand over the source files and access.' },
      ],
      caption: 'Up to RUB 25,000: no prepayment, pay after review on a test domain. Above RUB 25,000: 30/70 under contract.',
    },
    about: {
      kicker: '07 — ABOUT',
      title: 'A little about me',
      location: 'Omsk, Russia',
      avatarAlt: 'Portrait of Vladislav Bulov',
      name: 'Vladislav Bulov',
      description: 'I’m Vladislav, a developer based in Omsk. I help small businesses turn customer needs into a clear website: I plan the structure, build for mobile use, and support the launch. I hand over access and instructions, with no monthly website-builder fee.',
      localPresence: 'I work in Omsk. If useful, we can meet in the city center, review your current spreadsheets or processes, and outline the structure of the future website together.',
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
        contactPlaceholder: '+7 999 123-45-67, email, or @username',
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
        responseNote: 'Your request goes straight to my work email — I’ll reply within two hours or contact you on MAX.',
        submit: 'Send request',
        sending: 'Sending request…',
        success: 'Your request was accepted. I’ll reply within two hours or contact you on MAX.',
        logged: 'The request was recorded on the server. If you do not receive a reply, contact me on MAX or by email.',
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
          { title: 'Request delivery', body: 'The form sends your name, contact details, preferred method, and message to the website server. When SMTP is configured, the server emails the request to the work inbox; otherwise it records the request in the server log. Telegram Bot API delivery may be enabled separately as an optional copy.' },
          { title: 'Website analytics', body: 'The site uses Yandex Metrica for visit statistics. Depending on its settings and documentation, it may process site activity and technical device or browser data, including cookie data. The operator should separately verify applicable notice and consent requirements for analytics.' },
          { title: 'Retention and protection', body: 'Request data is used only to reply and discuss a project. If SMTP is not configured, the request is written to the server log; technical-log retention depends on the hosting settings. The operator takes reasonable steps to protect the data from unauthorized access.' },
          { title: 'Contact about your data', body: 'For questions, consent withdrawal, or requests to correct or delete data, contact Vladislav Bulov at tsf@chvladisl.ru or +7 995 515-29-81.' },
        ],
        close: 'Close policy',
      },
    },
    footer: {
      brand: 'Web developer · Omsk',
      note: 'I build websites and check them manually.',
      backTop: 'Back to top',
      backTopAria: 'Return to the top of the page',
    },
  },
};
