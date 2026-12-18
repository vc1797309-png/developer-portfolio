import type { EstimateOptionId, SiteTypeId } from './estimate';

export type Language = 'ru' | 'en';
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
    pricing: string;
    process: string;
    benefits: string;
    about: string;
    contact: string;
    whatsapp: string;
    max: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccentLead: string;
    titleAccent: string;
    description: string;
    employmentNote: string;
    screenshotAlt: string;
    previewBadge: string;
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
    whatsappMessage: (title: string) => string;
    note: string;
    items: Record<string, { title: string; description: string; imageAlt: string; stack?: string }>;
  };
  calculator: {
    kicker: string;
    title: string;
    intro: string;
    siteType: string;
    addOns: string;
    estimateKicker: string;
    estimateHeading: string;
    disclaimer: string;
    whatsapp: string;
    selectType: string;
    addOptionsHint: string;
    priceFrom: string;
    rub: string;
    plans: Record<SiteTypeId, {
      label: string;
      kicker: string;
      cardTitle: string;
      features: { title: string; detail: string }[];
      term: string;
    }>;
    addOnLabels: Record<EstimateOptionId, string>;
    estimateMessage: (type: string, options: string, amount: string) => string;
  };
  pricing: {
    kicker: string;
    title: string;
    intro: string;
    included: string;
    select: string;
    guarantee: string;
    notes: string[];
    calculatorCallout: string;
    calculatorLink: string;
  };
  benefits: {
    kicker: string;
    title: string;
    intro: string;
    items: string[];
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
      emailLabel: string;
      emailPlaceholder: string;
      emailRequired: string;
      emailTooLong: string;
      emailInvalid: string;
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
      error: string;
      errorWhatsapp: string;
      errorTelegram: string;
      errorMax: string;
    };
    privacyPolicy: {
      title: string;
      intro: string;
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
      title: 'Сайты для малого бизнеса в Омске — Владислав Булов',
      description: 'Сайты в Омске на React, TypeScript, Next.js и Tailwind CSS. SEO, PWA и LocalStorage подключаю по задаче: лендинги, сайты услуг и базы знаний. Смотрите проекты.',
      ogDescription: 'Лендинги, сайты услуг и базы знаний на React, TypeScript, Next.js и Tailwind CSS. SEO, PWA и LocalStorage — по задаче проекта.',
    },
    language: { switchLabel: 'EN', linkLabel: 'Переключить на английский' },
    theme: { switchToDark: 'Включить тёмную тему', switchToLight: 'Включить светлую тему' },
    nav: {
      aria: 'Основная навигация',
      home: 'В начало страницы',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      projects: 'Проекты',
      pricing: 'Цены',
      process: 'Этапы',
      benefits: 'Что получите',
      about: 'Обо мне',
      contact: 'Контакты',
      whatsapp: 'Написать в WhatsApp',
      max: 'Написать в MAX',
    },
    hero: {
      eyebrow: 'Владислав Булов · Создание сайтов в Омске',
      title: 'Делаю сайты для малого бизнеса в Омске.',
      titleAccentLead: 'Под ключ',
      titleAccent: ' — от структуры до хостинга.',
      description: 'Запущу быстрый сайт за 5–7 дней. Клиенты легко найдут ваши цены с телефона и сразу напишут в WhatsApp или Telegram. Вы платите один раз — сайт полностью принадлежит вам, без ежемесячной подписки как на конструкторах.',
      employmentNote: 'Работаю как самозанятый: договор, чек, фиксированная цена до старта.',
      screenshotAlt: 'Скриншот первого экрана концепта фотостудии «Люмен» в Омске',
      previewBadge: 'Официально по договору · Чек самозанятого · Личная встреча в Омске',
    },
    projects: {
      kicker: '01 — ПРОЕКТЫ',
      title: 'Проекты, которые можно открыть и проверить',
      intro: 'Пять опубликованных сайтов: справочники, база знаний и практические материалы. Каждый можно открыть и посмотреть.',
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
      kicker: 'ИДЕИ ДЛЯ ВАШЕГО ДЕЛА',
      title: 'Как будет выглядеть ваш сайт',
      intro: 'Восемь концепций сайтов для малого бизнеса и локальных проектов в Омске.',
      cta: 'Обсудить похожий проект',
      openSite: 'Открыть сайт',
      comingSoon: 'Сайт скоро появится',
      whatsappMessage: (title) => `Здравствуйте! Хочу сайт как в примере ${title}`,
      note: 'Это концепции. Ваш сайт будет с вашими фото, ценами и адресом',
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
      },
    },
    calculator: {
      kicker: 'КАЛЬКУЛЯТОР',
      title: 'Рассчитайте примерную стоимость',
      intro: 'Это ориентир. Точную цену назову после короткого обсуждения — бесплатно.',
      siteType: 'Тип сайта',
      addOns: 'Что добавить',
      estimateKicker: '03 / ИТОГ',
      estimateHeading: 'Примерная стоимость',
      disclaimer: 'Адаптация под телефон уже в цене. Это ориентир — точную стоимость назову после короткого обсуждения, бесплатно.',
      whatsapp: 'Обсудить в WhatsApp',
      selectType: 'Выберите тип сайта',
      addOptionsHint: 'Добавьте нужные опции — стоимость обновится сразу.',
      priceFrom: 'от',
      rub: '₽',
      plans: {
        businessCard: {
          label: 'Сайт-визитка',
          kicker: '00 / СТАРТ',
          cardTitle: 'Сайт-визитка',
          features: [
            { title: 'Одна страница', detail: '3–4 секции: о бизнесе, услуги и прайс, контакты.' },
            { title: 'Адаптив и базовое SEO', detail: 'те же стандарты, что в старших пакетах.' },
            { title: 'Заявка в мессенджер', detail: 'WhatsApp, Telegram, Max или звонок.' },
            { title: 'Задел на рост', detail: 'позже расширяется до лендинга без переделки.' },
          ],
          term: 'Срок: 3–4 дня',
        },
        landing: {
          label: 'Лендинг / концепт',
          kicker: '01 / ЛЕНДИНГ',
          cardTitle: 'Лендинг или концепт-сайт',
          features: [
            { title: 'Структура и тексты', detail: 'логика экранов (УТП, прайс, кейсы, FAQ) и копирайтинг без «рыбы».' },
            { title: 'Адаптив (Mobile-First)', detail: 'точная вёрстка под смартфоны от 320 px, планшеты и ПК.' },
            { title: 'Заявки и мессенджеры', detail: 'форма на почту, кнопки WhatsApp, Telegram, Max и звонка.' },
            { title: 'SEO, скорость и сдача', detail: 'локальные шрифты, WebP, запуск на Beget (.ru), ZIP, GitHub и README.' },
          ],
          term: 'Срок: 5–7 дней',
        },
        company: {
          label: 'Сайт компании',
          kicker: '02 / БИЗНЕС',
          cardTitle: 'Многостраничный сайт компании или услуг',
          features: [
            { title: 'До 5–10 страниц', detail: 'главная, отдельные разделы услуг, тарифы, галерея работ и контакты.' },
            { title: 'Навигация и сценарии', detail: 'адаптивное меню, сравнение пакетов, этапы работы и FAQ.' },
            { title: 'Формы и аналитика', detail: 'захват заявок под каждую услугу, мессенджеры и Яндекс Метрика.' },
            { title: 'SEO под регион и сдача', detail: 'метатеги и Schema.org на каждую страницу, чек НПД, исходники и 14 дней поддержки.' },
          ],
          term: 'Срок: 10–14 дней',
        },
        portal: {
          label: 'Портал / справочник',
          kicker: '03 / ПОРТАЛ',
          cardTitle: 'Портал / база знаний / справочник',
          features: [
            { title: 'Масштабируемая архитектура', detail: 'тематические разделы, категории и маршрутизация материалов.' },
            { title: 'Компоненты справочника', detail: 'оглавления, таблицы, чек-листы, пошаговые гайды и глоссарий.' },
            { title: 'Скорость PageSpeed 90+', detail: 'статический пререндеринг страниц (SSG) и оптимизация графики.' },
            { title: 'Чистый код и передача', detail: 'модульный React / TypeScript / Next.js, GitHub, README и 14 дней поддержки.' },
          ],
          term: 'Срок: от 14 дней',
        },
      },
      addOnLabels: {
        domain: 'Перенос на ваш действующий домен и корпоративная почта',
        form: 'Расширенная форма с отправкой заявки на почту или в Telegram',
        analytics: 'Яндекс.Метрика',
        map: 'Интерактивная карта Яндекс / 2ГИС с меткой и построением маршрута',
        theme: 'Переключатель светлой и тёмной темы с сохранением выбора',
        pwaPrint: 'PWA-режим установки как приложения и версия для печати / PDF',
        searchGlossary: 'Мгновенный поиск, фильтрация по тегам и словарь терминов',
        quiz: 'Интерактивный квиз или тесты с подсчётом баллов',
        copywriting: 'Проработка структуры и текстов с нуля без шаблонов и «рыбы»',
        progress: 'Прогресс и чек-листы в LocalStorage, уровни и экспорт JSON',
        bilingual: 'Русская и английская версии с SEO и hreflang',
        engineering: 'Инженерный или расчётный модуль на сайте',
        speed: 'Ускорение и PageSpeed 90+ — для действующих сайтов (в новых скорость уже в цене пакета)',
      },
      estimateMessage: (type, options, amount) => `Здравствуйте! Интересует сайт. Тип: ${type}. Дополнительно: ${options}. Примерная стоимость от ${amount} руб.`,
    },
    pricing: {
      kicker: '02 — ЦЕНЫ',
      title: 'Сколько стоит',
      intro: 'Фиксированная цена до старта. Работаю как самозанятый, выдаю чек.',
      included: 'Входит:',
      select: 'Выбрать',
      guarantee: 'Официальная работа по договору: чек самозанятого и акт приёмки. Полностью передаю исходники: ZIP-архив проекта, репозиторий на GitHub и README-инструкцию. После запуска — 14 дней бесплатной поддержки по поиску и исправлению багов.',
      notes: [
        'До начала разработки фиксируем ТЗ, сроки и стоимость в договоре. Структуру и сценарии согласуем заранее; правки прототипа до старта кода входят в стоимость.',
        'При сдаче подписываем акт приёмки, выдаю чек самозанятого и передаю ZIP-архив, репозиторий GitHub и README-инструкцию. 14 дней после запуска бесплатно исправляю баги; новый функционал согласуем отдельно.',
        'Точную цену назову после короткого созвона или переписки — бесплатно.',
      ],
      calculatorCallout: 'Нужны дополнительные функции (карта, поиск, калькулятор или перевод)? Соберите нужную комплектацию в калькуляторе выше.',
      calculatorLink: 'К калькулятору',
    },
    benefits: {
      kicker: '03 — ЧТО ВЫ ПОЛУЧИТЕ',
      title: 'Что вы получите',
      intro: 'Понятный результат, заранее согласованные условия и связь напрямую с исполнителем.',
      items: [
        'Сайт, который открывается на телефоне и компьютере',
        'Ваш клиент найдёт нужное и напишет вам — проверил перед сдачей на телефоне и на компьютере',
        'На связи в WhatsApp/Telegram/Max, отвечаю в день обращения',
        'Фиксированная цена до старта и чек самозанятого',
        'По задаче использую TypeScript, Next.js и Tailwind CSS; подключаю SEO, PWA и LocalStorage',
        'Российский хостинг (например, Beget) и домен .ru — на ваше имя, без подписки на конструктор. Хостинг и домен оплачиваются напрямую провайдерам.',
        'Чистый код и полная передача исходников: вы получаете ZIP-архив проекта, репозиторий на GitHub и понятную README-инструкцию — сайт не привязан ко мне и готов к дальнейшей поддержке.',
        'Официальная работа и гарантия: договор, чек самозанятого (подходит для отчётности ИП и ООО), акт приёмки и 2 недели бесплатной поддержки на поиск и устранение багов после запуска.',
      ],
    },
    process: {
      kicker: '04 — КАК ПРОХОДИТ РАБОТА',
      title: 'Как проходит работа: от задачи до сдачи',
      intro: 'Вы понимаете, что происходит на каждом этапе и когда ждать результат.',
      steps: [
        { title: 'Бриф, прототип и ТЗ', text: 'Обсуждаю задачу и аудиторию, собираю структурный прототип. До начала разработки фиксируем ТЗ, сроки и стоимость в договоре.' },
        { title: 'Чистый код и сборка', text: 'Пишу структурированный, читаемый код; собираю адаптивный mobile-first интерфейс, использую локальные шрифты, настраиваю SEO и оптимизирую PageSpeed.' },
        { title: 'Демонстрация и правки', text: 'Проверяю сайт по ссылке на предпросмотре на телефонах и компьютерах, вношу согласованные правки, пока результат не соответствует ТЗ.' },
        { title: 'Запуск, исходники и поддержка', text: 'Публикую сайт на российском хостинге (Beget) и подключаю домен .ru. Подписываем акт приёмки, выдаю чек самозанятого и передаю ZIP проекта, GitHub-репозиторий и README; 14 дней после запуска бесплатно исправляю баги.' },
      ],
      caption: 'Прозрачный процесс с письменными договорённостями на каждом этапе. Вы получаете исходники и документацию — сайт не привязан к одному исполнителю.',
    },
    about: {
      kicker: '05 — ОБО МНЕ',
      title: 'Немного обо мне',
      location: 'Омск, Россия',
      avatarAlt: 'Портрет Владислава Булова',
      name: 'Владислав Булов',
      description: 'Меня зовут Владислав, я из Омска. Делаю сайты для малого бизнеса и работаю с React, TypeScript, Next.js и Tailwind CSS. Настраиваю SEO; PWA и LocalStorage добавляю, когда они подходят задаче. Проверяю код и сценарии, работаю как самозанятый и выдаю чек.',
    },
    contact: {
      kicker: '06 — КОНТАКТЫ',
      title: 'Обсудим задачу?',
      intro: 'Напишите в WhatsApp, Telegram или Max либо позвоните — отвечу в день обращения. Номер:',
      maxAria: 'Открыть чат MAX',
      email: 'Написать на почту',
      honesty: 'Работаю как самозанятый. Выдаю чек. Оплата на карту или по СБП.',
      telegram: 'Написать в Telegram',
      telegramUnavailable: 'Ссылка на Telegram пока не указана',
      formKicker: '07 / ЗАЯВКА',
      formTitle: 'Удобнее оставить заявку?',
      formIntro: 'Опишите задачу и оставьте контакт для ответа. Заявка отправится через защищённый сервис формы.',
      form: {
        nameLabel: 'Имя',
        namePlaceholder: 'Как к вам обращаться',
        nameRequired: 'Укажите имя.',
        nameTooLong: 'Имя должно быть короче 80 символов.',
        nameTooShort: 'Укажите имя — не короче двух символов.',
        emailLabel: 'Электронная почта',
        emailPlaceholder: 'name@company.ru',
        emailRequired: 'Укажите электронную почту.',
        emailTooLong: 'Адрес слишком длинный.',
        emailInvalid: 'Проверьте адрес электронной почты.',
        messageLabel: 'Сообщение',
        messagePlaceholder: 'Коротко расскажите, что хотите обсудить',
        messageRequired: 'Напишите сообщение.',
        messageTooLong: 'Сообщение должно быть короче 500 символов.',
        messageTooShort: 'Сообщение должно содержать не менее 10 символов.',
        privacy: 'Имя, почта и сообщение передаются через Web3Forms для ответа. Не указывайте чувствительные данные.',
        consentLead: 'Я согласен на обработку персональных данных в соответствии с',
        privacyPolicyLink: 'Политикой конфиденциальности',
        consentHint: 'Без согласия отправить заявку нельзя.',
        consentRequired: 'Чтобы отправить заявку, подтвердите согласие.',
        consentAccepted: 'Согласие на обработку персональных данных: принято',
        responseNote: 'Отвечу в течение дня. Если срочно — напишите в WhatsApp, Telegram или Max.',
        submit: 'Отправить заявку',
        sending: 'Отправляю заявку…',
        success: 'Заявка отправлена. Отвечу по указанной почте.',
        error: 'Не удалось отправить заявку. Выберите удобный способ связи:',
        errorWhatsapp: 'Написать в WhatsApp',
        errorTelegram: 'Написать в Telegram',
        errorMax: 'Написать в MAX',
      },
      privacyPolicy: {
        title: 'Политика обработки персональных данных',
        intro: 'Оператор: Владислав Булов, плательщик налога на профессиональный доход (самозанятый), г. Омск. Эта политика описывает обработку данных, отправленных через форму на сайте.',
        sections: [
          { title: 'Какие данные и для чего', body: 'Форма собирает имя, адрес электронной почты и текст обращения, чтобы ответить на запрос и обсудить возможный заказ. Не отправляйте через форму паспортные, медицинские, платёжные и другие чувствительные сведения.' },
          { title: 'Основание обработки', body: 'Данные из формы обрабатываются после того, как вы поставите отметку согласия и отправите заявку. Вы можете отозвать согласие или запросить доступ, исправление либо удаление данных по адресу tsf@chvladisl.ru или телефону +7 995 515-29-81, если их дальнейшее хранение не требуется по закону.' },
          { title: 'Сервис формы', body: 'Для доставки заявок используется Web3Forms. Имя, адрес электронной почты и сообщение передаются этому сервису. Срок хранения, расположение серверов и возможная передача данных за пределы России зависят от условий провайдера и должны быть проверены оператором перед использованием формы.' },
          { title: 'Аналитика сайта', body: 'На сайте работает Яндекс.Метрика для статистики посещений. Сервис может обрабатывать сведения о действиях на сайте и технические данные устройства и браузера, включая данные cookie, согласно своим настройкам и документам. Оператору следует отдельно проверить требования к уведомлению и согласию для аналитики.' },
          { title: 'Сроки хранения и защита', body: 'Данные заявки используются только для ответа и обсуждения заказа. Они хранятся у оператора и провайдера формы столько, сколько необходимо для этой цели, с учётом сроков провайдера и требований закона. Оператор принимает разумные меры для защиты данных от неправомерного доступа.' },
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
      title: 'Websites for Omsk Small Businesses — Vladislav Bulov',
      description: 'Websites for Omsk businesses with React, TypeScript, Next.js and Tailwind CSS. Add SEO, PWA and LocalStorage features where the project needs them. See my work.',
      ogDescription: 'Landing pages, service websites and knowledge bases with React, TypeScript, Next.js and Tailwind CSS. SEO, PWA and LocalStorage when useful.',
    },
    language: { switchLabel: 'RU', linkLabel: 'Switch to Russian' },
    theme: { switchToDark: 'Switch to dark theme', switchToLight: 'Switch to light theme' },
    nav: {
      aria: 'Main navigation',
      home: 'Go to the top of the page',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      projects: 'Projects',
      pricing: 'Pricing',
      process: 'How it works',
      benefits: 'What you get',
      about: 'About',
      contact: 'Contact',
      whatsapp: 'Message on WhatsApp',
      max: 'Message on MAX',
    },
    hero: {
      eyebrow: 'Vladislav Bulov · Website design and development in Omsk',
      title: 'I build websites for small businesses in Omsk.',
      titleAccentLead: 'End-to-end',
      titleAccent: ' — from structure to hosting.',
      description: 'I’ll launch a fast website in 5–7 days. Customers can easily find your prices on their phone and message you on WhatsApp or Telegram. You pay once; the website belongs to you, with no monthly website-builder subscription.',
      employmentNote: 'Registered as self-employed in Russia: written agreement, receipt, and a fixed price before work begins.',
      screenshotAlt: 'First-screen screenshot of the Lyumen photo studio website concept in Omsk',
      previewBadge: 'Written contract · Self-employed receipt · In-person meeting in Omsk',
    },
    projects: {
      kicker: '01 — PROJECTS',
      title: 'Projects you can open and explore',
      intro: 'Five published websites: reference guides, a knowledge base, and practical resources. Open each one to explore.',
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
      kicker: 'CONCEPTS FOR YOUR BUSINESS',
      title: 'A preview of your future website',
      intro: 'Eight website concepts for small businesses and local projects in Omsk.',
      cta: 'Discuss a similar project',
      openSite: 'Open site',
      comingSoon: 'Website coming soon',
      whatsappMessage: (title) => `Hello! I’d like a website like the ${title} concept.`,
      note: 'These are portfolio concepts, not active businesses. Your website will use your photos, prices, and address.',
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
      },
    },
    calculator: {
      kicker: 'ESTIMATOR',
      title: 'Estimate your project',
      intro: 'This is a starting estimate. I’ll confirm the price after a short, free discussion.',
      siteType: 'Website type',
      addOns: 'Optional add-ons',
      estimateKicker: '03 / TOTAL',
      estimateHeading: 'Estimated price',
      disclaimer: 'Mobile adaptation is included. This is an estimate — I’ll confirm the exact price after a short, free discussion.',
      whatsapp: 'Discuss on WhatsApp',
      selectType: 'Choose a website type',
      addOptionsHint: 'Select any add-ons to update the estimate.',
      priceFrom: 'from',
      rub: 'RUB',
      plans: {
        businessCard: {
          label: 'Business card website',
          kicker: '00 / START',
          cardTitle: 'Business card website',
          features: [
            { title: 'One page', detail: '3–4 sections: about the business, services and pricing, contacts.' },
            { title: 'Responsive and baseline SEO', detail: 'the same standards as in the larger packages.' },
            { title: 'Messenger inquiry', detail: 'WhatsApp, Telegram, Max, or a phone call.' },
            { title: 'Room to grow', detail: 'expand it into a landing page later without rebuilding.' },
          ],
          term: 'Typical timing: 3–4 days',
        },
        landing: {
          label: 'Landing / concept',
          kicker: '01 / LANDING',
          cardTitle: 'Landing page or concept site',
          features: [
            { title: 'Structure & copy', detail: 'conversion flow (USP, pricing, cases, FAQ) with zero placeholder text.' },
            { title: 'Mobile-First layout', detail: 'responsive across phones from 320 px, tablets, and desktops.' },
            { title: 'Leads & messengers', detail: 'email form plus quick WhatsApp, Telegram, Max, and call buttons.' },
            { title: 'SEO, speed & handoff', detail: 'local fonts, WebP, hosting launch, ZIP, GitHub, and README.' },
          ],
          term: 'Typical timing: 5–7 days',
        },
        company: {
          label: 'Company website',
          kicker: '02 / BUSINESS',
          cardTitle: 'Multi-page company or service website',
          features: [
            { title: 'Up to 5–10 pages', detail: 'home, dedicated service pages, pricing, gallery, and contacts.' },
            { title: 'Navigation & flows', detail: 'responsive menu, package comparisons, workflow steps, and FAQ.' },
            { title: 'Forms & analytics', detail: 'tailored lead capture per service, messengers, and analytics.' },
            { title: 'Local SEO & handoff', detail: 'per-page meta tags & Schema.org, receipt, source code, and 14-day support.' },
          ],
          term: 'Typical timing: 10–14 days',
        },
        portal: {
          label: 'Portal / guide',
          kicker: '03 / PORTAL',
          cardTitle: 'Content portal / knowledge base / guide',
          features: [
            { title: 'Scalable architecture', detail: 'organized sections, categories, and clean content routing.' },
            { title: 'Knowledge-base UI', detail: 'tables of contents, data tables, checklists, step guides, and glossaries.' },
            { title: 'PageSpeed 90+ speed', detail: 'static pre-rendering (SSG) and responsive asset optimization.' },
            { title: 'Clean code & handoff', detail: 'modular React / TypeScript / Next.js, GitHub, README, and 14-day support.' },
          ],
          term: 'Typical timing: 14 days or more',
        },
      },
      addOnLabels: {
        domain: 'Move to your existing domain and business email',
        form: 'Advanced inquiry form with email or Telegram delivery',
        analytics: 'Yandex Metrica',
        map: 'Interactive Yandex / 2GIS map with a pin and route planning',
        theme: 'Light / dark theme switcher with saved preference',
        pwaPrint: 'Installable PWA mode and print / PDF version',
        searchGlossary: 'Instant search, tag filtering, and glossary',
        quiz: 'Interactive quiz or tests with scoring',
        copywriting: 'Custom structure and copywriting from scratch, without templates or filler',
        progress: 'Client-side progress, checklists, levels, and JSON export with LocalStorage',
        bilingual: 'Bilingual RU / EN version with SEO and hreflang',
        engineering: 'Engineering or calculation module on the website',
        speed: 'Speed and PageSpeed 90+ — for existing websites (new builds include speed in the package)',
      },
      estimateMessage: (type, options, amount) => `Hello! I’m interested in a website. Type: ${type}. Add-ons: ${options}. Estimated starting price: ${amount} RUB.`,
    },
    pricing: {
      kicker: '02 — PRICING',
      title: 'How much it costs',
      intro: 'Fixed price before work begins. Registered as self-employed in Russia; receipt provided.',
      included: 'Includes:',
      select: 'Choose',
      guarantee: 'Official work under contract, with a self-employed receipt and acceptance act. Full source handoff: project ZIP, GitHub repository, and README guide. Includes 14 days of free post-launch bug-fix support.',
      notes: [
        'Before development, we put the specification, timeline, and price in a contract. We agree on the structure and key flows first; prototype revisions before coding are included.',
        'At handoff, we sign an acceptance act. I provide a self-employed receipt and deliver the project ZIP, GitHub repository, and README guide. Bug fixes are free for 14 days after launch; new features are scoped separately.',
        'I’ll confirm the exact price after a short call or message — free of charge.',
      ],
      calculatorCallout: 'Need extra features (a map, search, a calculator, or a translation)? Build the configuration you need in the calculator above.',
      calculatorLink: 'Go to calculator',
    },
    benefits: {
      kicker: '03 — WHAT YOU GET',
      title: 'What you get',
      intro: 'A clear result, agreed terms, and direct communication with the person building your site.',
      items: [
        'A website that works on phones and computers',
        'Your customer will find what they need and contact you — checked on a phone and computer before handoff',
        'Available on WhatsApp/Telegram/Max; reply the same day',
        'A fixed price before work begins and a self-employment receipt',
        'TypeScript, Next.js, and Tailwind CSS when they fit; SEO, PWA, and LocalStorage as needed',
        'Russian hosting (such as Beget) and a .ru domain registered in your name, with no website-builder subscription. Hosting and domain are paid directly to providers.',
        'Clean code & full source handoff: you receive a project ZIP archive, a GitHub repository, and a clear README guide — zero vendor lock-in for future maintenance.',
        'Official contract & warranty: formal agreement, official self-employed receipt, acceptance act, and 2 weeks of free bug-fix support after launch.',
      ],
    },
    process: {
      kicker: '04 — HOW IT WORKS',
      title: 'From the first conversation to handoff',
      intro: 'You know what is happening at each stage and when to expect a result.',
      steps: [
        { title: 'Brief, Prototype & Spec', text: 'I discuss the brief and audience, create a structural prototype, and lock the specification, timeline, and price in a contract before development.' },
        { title: 'Clean Code & Build', text: 'I write structured, readable code; build a responsive, mobile-first layout; use local fonts; set up SEO; and optimize PageSpeed.' },
        { title: 'Preview & Revisions', text: 'I test the site through a live preview link on phones and desktops, then apply structured revisions until it matches the specification.' },
        { title: 'Launch, Handoff & Support', text: 'I deploy the site to Russian hosting (Beget) and connect your .ru domain. We sign the acceptance act; I provide the official self-employed tax receipt and hand over the project ZIP, GitHub repository, and README. I provide 14 days of free post-launch bug-fix support.' },
      ],
      caption: 'A transparent, documented process from brief to handoff. You receive the source code and instructions, with no vendor lock-in.',
    },
    about: {
      kicker: '05 — ABOUT',
      title: 'A little about me',
      location: 'Omsk, Russia',
      avatarAlt: 'Portrait of Vladislav Bulov',
      name: 'Vladislav Bulov',
      description: 'I’m Vladislav, based in Omsk. I build websites for small businesses with React, TypeScript, Next.js, and Tailwind CSS. I set up SEO and add PWA or LocalStorage features when they fit the project. I test the code and key flows. I am self-employed in Russia and provide a receipt.',
    },
    contact: {
      kicker: '06 — CONTACT',
      title: 'Let’s discuss your project',
      intro: 'Message me on WhatsApp, Telegram, or Max, or call — I reply the same day. Phone:',
      maxAria: 'Open MAX chat',
      email: 'Send an email',
      honesty: 'Registered as self-employed in Russia. Receipt provided. Payment by card or Faster Payments System.',
      telegram: 'Message on Telegram',
      telegramUnavailable: 'Telegram link has not been added yet',
      formKicker: '07 / PROJECT REQUEST',
      formTitle: 'Prefer to leave a request?',
      formIntro: 'Describe your project and leave a way to reach you. The request is sent through a secure form service.',
      form: {
        nameLabel: 'Name',
        namePlaceholder: 'How should I address you?',
        nameRequired: 'Please enter your name.',
        nameTooLong: 'Name must be fewer than 80 characters.',
        nameTooShort: 'Please enter a name with at least two characters.',
        emailLabel: 'Email address',
        emailPlaceholder: 'name@company.com',
        emailRequired: 'Please enter your email address.',
        emailTooLong: 'Email address is too long.',
        emailInvalid: 'Please check the email address.',
        messageLabel: 'Project details',
        messagePlaceholder: 'Briefly describe what you would like to discuss',
        messageRequired: 'Please enter a message.',
        messageTooLong: 'Message must be fewer than 500 characters.',
        messageTooShort: 'Message must contain at least 10 characters.',
        privacy: 'Your name, email, and message are sent through Web3Forms so I can reply. Do not include sensitive information.',
        consentLead: 'I consent to the processing of my personal data in accordance with the',
        privacyPolicyLink: 'Privacy Policy',
        consentHint: 'You must give consent before sending the request.',
        consentRequired: 'Please confirm consent to send your request.',
        consentAccepted: 'Personal data processing consent: accepted',
        responseNote: 'I’ll reply within a day. If it’s urgent, message me on WhatsApp, Telegram, or Max.',
        submit: 'Send request',
        sending: 'Sending request…',
        success: 'Your request was sent. I’ll reply to the email you provided.',
        error: 'The request could not be sent. Choose a direct way to contact me:',
        errorWhatsapp: 'Message on WhatsApp',
        errorTelegram: 'Message on Telegram',
        errorMax: 'Message on MAX',
      },
      privacyPolicy: {
        title: 'Personal Data Processing Policy',
        intro: 'Operator: Vladislav Bulov, self-employed taxpayer, Omsk, Russia. This policy describes how data submitted through the website form is handled.',
        sections: [
          { title: 'Data collected and purpose', body: 'The form collects your name, email address, and message so the operator can reply and discuss a potential project. Do not submit passport, medical, payment, or other sensitive information.' },
          { title: 'Legal basis', body: 'Form data is processed after you check the consent box and submit the request. You may withdraw consent or request access, correction, or deletion by emailing tsf@chvladisl.ru or calling +7 995 515-29-81, unless the law requires continued storage.' },
          { title: 'Form provider', body: 'Web3Forms delivers form submissions. Your name, email address, and message are sent to this service. Its retention period, server locations, and any transfers outside Russia depend on the provider’s terms and must be checked by the operator before using the form.' },
          { title: 'Website analytics', body: 'The site uses Yandex Metrica for visit statistics. Depending on its settings and documentation, it may process site activity and technical device or browser data, including cookie data. The operator should separately verify applicable notice and consent requirements for analytics.' },
          { title: 'Retention and protection', body: 'Request data is used only to reply and discuss a project. The operator and form provider retain it only as long as needed for that purpose, subject to the provider’s retention terms and legal requirements. The operator takes reasonable steps to protect the data from unauthorized access.' },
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
