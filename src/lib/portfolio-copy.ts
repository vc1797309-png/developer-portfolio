import type { EstimateOptionId, SiteTypeId } from './estimate';

export type Language = 'ru' | 'en';
export type ProjectTranslation = {
  title: string;
  category: string;
  description: string;
  task: string;
  solution: string;
  result: string;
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
    titleAccent: string;
    description: string;
    employmentNote: string;
    screenshotAlt: string;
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
    moreTitle: string;
    moreIntro: string;
    draftLabel: string;
    cta: string;
    openSite: string;
    whatsappMessage: (title: string) => string;
    note: string;
    items: Record<string, { title: string; description: string; imageAlt: string }>;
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
    plans: Record<SiteTypeId, { label: string; kicker: string; cardTitle: string; includes: string; term: string }>;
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
    maxAria: (phone: string) => string;
    email: string;
    honesty: string;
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
      responseNote: string;
      honeypot: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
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
      description: 'Лендинги, сайты-визитки, справочники и каталоги для малого бизнеса в Омске. Владислав Булов: под ключ, от структуры до хостинга. Первая консультация бесплатно.',
      ogDescription: 'Лендинги, сайты-визитки, справочники и каталоги для малого бизнеса в Омске — под ключ, от структуры до хостинга.',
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
      max: 'Позвонить',
    },
    hero: {
      eyebrow: 'Владислав Булов · сайты для бизнеса · Омск',
      title: 'Делаю сайты для малого бизнеса в Омске.',
      titleAccent: 'Под ключ — от структуры до хостинга.',
      description: 'Лендинги, сайты-визитки, справочники и каталоги. Отвечаю в день обращения. Первая консультация — бесплатно.',
      employmentNote: 'Работаю как самозанятый: договор, чек, фиксированная цена до старта.',
      screenshotAlt: 'Главная страница проекта «Понятный компьютер»',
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
          task: 'Собрать понятную структуру справочника по компьютерной грамотности.',
          solution: 'Организовал разделы, поиск и фильтрацию материалов; проверил основные сценарии навигации.',
          result: 'Сайт опубликован на Netlify; главная страница и материалы справочника доступны без входа.',
          imageAlt: 'Скриншот сайта «Понятный компьютер» с каталогом справочных материалов',
          state: 'Скриншот опубликованного сайта',
        },
        '02': {
          title: 'Столярная мастерская',
          category: 'Сайт · база знаний',
          description: 'Материалы о столярном деле: уроки, планы проектов, справочник пород древесины, глоссарий и безопасность.',
          task: 'Собрать учебный сайт, где столяр найдёт уроки, проекты и справочные материалы.',
          solution: 'Связал тематические разделы, уроки, планы проектов, справочник древесины, глоссарий и материалы по безопасности.',
          result: 'Сайт доступен на Netlify и служит источником контента для мобильного приложения.',
          imageAlt: 'Скриншот сайта «Столярная мастерская» с учебными материалами',
          state: 'Скриншот опубликованного сайта',
        },
        '03': {
          title: 'Здоровье в ритме природы',
          category: 'Сайт · справочник',
          description: 'Справочник о здоровом образе жизни: питание, завтрак, бег и восстановление, гимнастика, спина, сон, ходьба и полезные привычки.',
          task: 'Собрать в одном месте вводные материалы о питании, движении, сне и привычках.',
          solution: 'В предоставленной HTML-странице краткие обзоры ведут к полным статьям по девяти темам.',
          result: 'Публичная версия открывается по ссылке; на карточке показан скриншот её главной страницы.',
          imageAlt: 'Скриншот главной страницы сайта «Здоровье в ритме природы» с лесным фоном и заголовком',
          state: 'Скриншот опубликованного сайта',
        },
        '04': {
          title: 'Чистый чертёж',
          category: 'Сайт · справочник',
          description: 'Справочник по плотницкому делу для частных застройщиков: чертежи, калькуляторы и база знаний о крышах, лестницах, беседках и полах.',
          task: 'Собрать практический справочник по деревянному строительству для самостоятельной работы.',
          solution: 'Объединил каталог проектов, калькуляторы материалов и конструкций, а также базу знаний с терминами и схемами.',
          result: 'Публичная версия открывается по ссылке; на карточке показан скриншот главной страницы.',
          imageAlt: 'Скриншот главной страницы «Чистый чертёж» с каталогом проектов, калькуляторами и базой знаний',
          state: 'Скриншот опубликованного сайта',
        },
        '05': {
          title: 'Основы работы курьером',
          category: 'Сайт · справочник',
          description: 'Справочник: форматы работы, подготовка к смене, типичный заказ, маршрут, эффективность и библиотека знаний.',
          task: 'Собрать практическое введение в работу курьером — от выбора формата до безопасной доставки заказа.',
          solution: 'В HTML-версии есть чек-лист, этапы заказа, советы, мифы о доставке и ответы на частые вопросы.',
          result: 'Публичная версия доступна по ссылке; карточка показывает скриншот главной страницы.',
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
      intro: 'Три концепции для малого бизнеса и пять новых идей для бьюти-сферы.',
      moreTitle: 'Ещё пять концептов для бьюти-сферы',
      moreIntro: 'Новые эскизы на основе визуального проекта салона: каждый показывает отдельный формат сайта. Они пока не опубликованы.',
      draftLabel: 'Новый эскиз · не опубликован',
      cta: 'Хочу такой же',
      openSite: 'Открыть сайт',
      whatsappMessage: (title) => `Здравствуйте! Хочу сайт как в примере ${title}`,
      note: 'Это концепции. Ваш сайт будет с вашими фото, ценами и адресом',
      items: {
        'beauty-salon': {
          title: 'Салон красоты',
          description: 'Цены без навязывания, запись в WhatsApp, фото мастеров',
          imageAlt: 'Скриншот первого экрана дизайн-концепта сайта салона красоты Atelier',
        },
        'auto-service': {
          title: 'Автосервис',
          description: 'Цены до ремонта, согласование каждого шага, гарантия',
          imageAlt: 'Скриншот первого экрана концепта сайта автосервиса с демонстрационной схемой диагностики',
        },
        'coffee-shop': {
          title: 'Кофейня',
          description: 'Розетки, Wi-Fi, завтраки до 12:00 — то, что важно каждый день',
          imageAlt: 'Скриншот первого экрана дизайн-концепта кофейни «Тихое утро»',
        },
        'salon-hair': {
          title: 'Студия волос',
          description: 'Концепт для записи на стрижку и окрашивание с отдельной презентацией услуг и образов.',
          imageAlt: 'Сгенерированный визуальный образ для концепта сайта студии волос',
        },
        'salon-nails': {
          title: 'Ногтевая студия',
          description: 'Эскиз сайта с акцентом на направления маникюра, палитру и примеры дизайна.',
          imageAlt: 'Сгенерированный визуальный образ для концепта сайта ногтевой студии',
        },
        'salon-brows': {
          title: 'Студия бровей и ресниц',
          description: 'Компактная структура: услуги, галерея образов и понятный путь к записи.',
          imageAlt: 'Сгенерированный визуальный образ для концепта сайта студии бровей и ресниц',
        },
        'salon-spa': {
          title: 'Пространство ухода',
          description: 'Спокойный сайт-концепт, где визуальная атмосфера помогает выбрать направление ухода.',
          imageAlt: 'Сгенерированный интерьер для концепта сайта пространства ухода',
        },
        'salon-atelier': {
          title: 'Ателье красоты',
          description: 'Многонаправленный формат с отдельными разделами для волос, ногтей и оформления взгляда.',
          imageAlt: 'Коллаж направлений волос, ногтей и бровей для концепта сайта ателье красоты',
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
      disclaimer: 'Адаптация под телефон уже в цене. Точную стоимость назову после обсуждения — бесплатно.',
      whatsapp: 'Обсудить в WhatsApp',
      selectType: 'Выберите тип сайта',
      addOptionsHint: 'Добавьте нужные опции — стоимость обновится сразу.',
      priceFrom: 'от',
      rub: '₽',
      plans: {
        landing: {
          label: 'Лендинг / визитка',
          kicker: '01 / СТАРТ',
          cardTitle: 'Сайт-визитка / лендинг',
          includes: '1–3 экрана, адаптив, форма заявки, домен + хостинг на 1 год, SSL, инструкция.',
          term: 'Срок: 5–7 дней',
        },
        catalog: {
          label: 'Справочник / каталог',
          kicker: '02 / КАТАЛОГ',
          cardTitle: 'Справочник / каталог',
          includes: 'навигация, поиск/фильтры, адаптив, домен + хостинг на 1 год, SSL, инструкция.',
          term: 'Срок: 10–14 дней',
        },
      },
      addOnLabels: {
        domain: 'Настройка домена + хостинга + SSL',
        form: 'Форма заявки на почту или в Telegram',
        analytics: 'Яндекс.Метрика',
      },
      estimateMessage: (type, options, amount) => `Здравствуйте! Интересует сайт. Тип: ${type}. Дополнительно: ${options}. Примерная стоимость от ${amount} руб.`,
    },
    pricing: {
      kicker: '02 — ЦЕНЫ',
      title: 'Сколько стоит',
      intro: 'Фиксированная цена до старта. Работаю как самозанятый, выдаю чек.',
      included: 'Входит:',
      select: 'Выбрать',
      guarantee: 'После сдачи — 14 дней бесплатных правок (тексты, фото, цвета). Дальше — по договорённости.',
      notes: [
        'Перед стартом согласуем структуру и сценарии. Если на этапе прототипа что-то не подходит — правим до старта, без доплат.',
        'Точную цену назову после короткого созвона или переписки — бесплатно.',
      ],
    },
    benefits: {
      kicker: '03 — ЧТО ВЫ ПОЛУЧИТЕ',
      title: 'Что вы получите',
      intro: 'Понятный результат, заранее согласованные условия и связь напрямую с исполнителем.',
      items: [
        'Сайт, который открывается на телефоне и компьютере',
        'Клиент может найти информацию и написать вам — проверено на телефоне и компьютере',
        'На связи в WhatsApp, отвечаю в день обращения',
        'Фиксированная цена до старта и чек самозанятого',
      ],
    },
    process: {
      kicker: '04 — КАК ПРОХОДИТ РАБОТА',
      title: 'Как проходит работа: от задачи до сдачи',
      intro: 'Вы понимаете, что происходит на каждом этапе и когда ждать результат.',
      steps: [
        { title: 'Уточняю задачу', text: 'Разбираю цель, аудиторию и сценарии, которые должны работать в первую очередь.' },
        { title: 'Собираю с AI', text: 'Превращаю согласованную структуру в рабочую версию и проверяю основные сценарии.' },
        { title: 'Проверяю вручную', text: 'Читаю код, исправляю логику, сверяю интерфейс с задачей.' },
        { title: 'Тестирую и сдаю', text: 'Проверяю адаптивность и основные сценарии, передаю готовый результат.' },
      ],
      caption: 'Сроки: лендинг — 5–7 дней, справочник — 10–14 дней. Точный срок называю после уточнения задачи.',
    },
    about: {
      kicker: '05 — ОБО МНЕ',
      title: 'Немного обо мне',
      location: 'Омск, Россия',
      avatarAlt: 'Инициалы Владислава Булова',
      name: 'Владислав Булов',
      description: 'Меня зовут Владислав, я из Омска. Делаю сайты для малого бизнеса: лендинги, визитки, справочники. Читаю код, проверяю сценарии, исправляю ошибки и довожу сайт до готового результата. Работаю как самозанятый, выдаю чек.',
    },
    contact: {
      kicker: '06 — КОНТАКТЫ',
      title: 'Обсудим задачу?',
      intro: 'Напишите в WhatsApp или позвоните — отвечу в день обращения. Номер:',
      maxAria: (phone) => `Позвонить по номеру ${phone}`,
      email: 'Написать на почту',
      honesty: 'Работаю как самозанятый. Выдаю чек. Оплата на карту или по СБП.',
      formKicker: '07 / ЗАЯВКА',
      formTitle: 'Удобнее оставить заявку?',
      formIntro: 'Напишите, что нужно сделать, и оставьте контакт для ответа. Заявка попадёт в защищённую форму Netlify.',
      form: {
        nameLabel: 'Имя',
        namePlaceholder: 'Как к вам обращаться',
        nameRequired: 'Укажите имя.',
        nameTooLong: 'Имя должно быть короче 80 символов.',
        nameTooShort: 'Укажите имя — не короче двух символов.',
        emailLabel: 'Электронная почта',
        emailPlaceholder: 'you@example.com',
        emailRequired: 'Укажите электронную почту.',
        emailTooLong: 'Адрес слишком длинный.',
        emailInvalid: 'Проверьте адрес электронной почты.',
        messageLabel: 'Сообщение',
        messagePlaceholder: 'Коротко расскажите, что хотите обсудить',
        messageRequired: 'Напишите сообщение.',
        messageTooLong: 'Сообщение должно быть короче 500 символов.',
        messageTooShort: 'Сообщение должно содержать не менее 10 символов.',
        privacy: 'Имя, почта и сообщение передаются через Netlify Forms и доступны владельцу сайта для ответа. Не указывайте чувствительные данные.',
        responseNote: 'Отвечу в течение дня. Если срочно — напишите в WhatsApp.',
        honeypot: 'Не заполняйте это поле',
        submit: 'Отправить заявку',
        sending: 'Отправляю заявку…',
        success: 'Netlify подтвердил приём заявки. Отвечу по указанной почте.',
        error: 'Не удалось подтвердить отправку. Заявка не отмечена как отправленная — напишите в WhatsApp или на почту.',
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
      description: 'Landing pages, business websites, guides, and catalogs for small businesses in Omsk. Vladislav Bulov delivers projects from structure to hosting. The first consultation is free.',
      ogDescription: 'Landing pages, business websites, guides, and catalogs for small businesses in Omsk, delivered from structure to hosting.',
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
      max: 'Call',
    },
    hero: {
      eyebrow: 'Vladislav Bulov · websites for small businesses · Omsk',
      title: 'I build websites for small businesses in Omsk.',
      titleAccent: 'End-to-end — from structure to hosting.',
      description: 'Landing pages, business websites, guides, and catalogs. I reply the same day. The first consultation is free.',
      employmentNote: 'Registered as self-employed in Russia: written agreement, receipt, and a fixed price before work begins.',
      screenshotAlt: 'Homepage screenshot of Clear Computer Guide, a Russian-language project',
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
          result: 'Published on Netlify; the homepage and guide materials are available without signing in.',
          imageAlt: 'Screenshot of the Russian-language Clear Computer Guide website and its article catalog',
          state: 'Screenshot of published website',
        },
        '02': {
          title: 'Woodworking Workshop (Столярная мастерская)',
          category: 'Website · knowledge base',
          description: 'A Russian-language woodworking resource with lessons, project plans, a wood species guide, glossary, and safety information.',
          task: 'Build a learning site where woodworkers can find lessons, projects, and reference materials.',
          solution: 'Connected topic sections, lessons, project plans, a wood guide, a glossary, and safety materials.',
          result: 'Published on Netlify and used as the content source for a companion mobile app.',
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
      intro: 'Three small-business concepts plus five new ideas for beauty businesses.',
      moreTitle: 'Five more beauty website concepts',
      moreIntro: 'New sketches based on the salon’s visual project. Each explores a different website format and is not published yet.',
      draftLabel: 'New sketch · not published',
      cta: 'I want one like this',
      openSite: 'Open site',
      whatsappMessage: (title) => `Hello! I’d like a website like the ${title} concept.`,
      note: 'These are portfolio concepts, not active businesses. Your website will use your photos, prices, and address.',
      items: {
        'beauty-salon': {
          title: 'Beauty salon',
          description: 'Clear prices, WhatsApp contact, and space for stylist profiles.',
          imageAlt: 'First-screen screenshot of the Atelier beauty salon website concept',
        },
        'auto-service': {
          title: 'Auto repair shop',
          description: 'Upfront repair estimates, approval at every step, and a clear warranty policy.',
          imageAlt: 'First-screen screenshot of an auto repair website concept with a diagnostic diagram',
        },
        'coffee-shop': {
          title: 'Coffee shop',
          description: 'Power outlets, Wi-Fi, and breakfast until noon — everyday details that matter.',
          imageAlt: 'First-screen screenshot of the Quiet Morning coffee shop website concept',
        },
        'salon-hair': {
          title: 'Hair studio',
          description: 'A concept for haircut and color appointments, with dedicated service and style galleries.',
          imageAlt: 'Generated visual for a hair studio website concept',
        },
        'salon-nails': {
          title: 'Nail studio',
          description: 'A website sketch focused on manicure services, color choices, and design examples.',
          imageAlt: 'Generated visual for a nail studio website concept',
        },
        'salon-brows': {
          title: 'Brow and lash studio',
          description: 'A compact structure for services, a style gallery, and a clear path to booking.',
          imageAlt: 'Generated visual for a brow and lash studio website concept',
        },
        'salon-spa': {
          title: 'Self-care space',
          description: 'A calm website concept where the visual atmosphere helps visitors explore services.',
          imageAlt: 'Generated interior for a self-care space website concept',
        },
        'salon-atelier': {
          title: 'Beauty atelier',
          description: 'A multi-service concept with separate sections for hair, nails, and brow styling.',
          imageAlt: 'Collage of hair, nail, and brow visuals for a beauty atelier website concept',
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
      disclaimer: 'Mobile adaptation is included. I’ll confirm the exact price after a free discussion.',
      whatsapp: 'Discuss on WhatsApp',
      selectType: 'Choose a website type',
      addOptionsHint: 'Select any add-ons to update the estimate.',
      priceFrom: 'from',
      rub: 'RUB',
      plans: {
        landing: {
          label: 'Landing page / business site',
          kicker: '01 / START',
          cardTitle: 'Landing page / business website',
          includes: '1–3 sections, responsive layout, inquiry form, domain + 1 year of hosting, SSL, and handoff instructions.',
          term: 'Typical timing: 5–7 days',
        },
        catalog: {
          label: 'Guide / catalog',
          kicker: '02 / CATALOG',
          cardTitle: 'Guide / catalog',
          includes: 'navigation, search and filters, responsive layout, domain + 1 year of hosting, SSL, and handoff instructions.',
          term: 'Typical timing: 10–14 days',
        },
      },
      addOnLabels: {
        domain: 'Domain, hosting, and SSL setup',
        form: 'Inquiry form sent to email or Telegram',
        analytics: 'Yandex Metrica',
      },
      estimateMessage: (type, options, amount) => `Hello! I’m interested in a website. Type: ${type}. Add-ons: ${options}. Estimated starting price: ${amount} RUB.`,
    },
    pricing: {
      kicker: '02 — PRICING',
      title: 'How much it costs',
      intro: 'Fixed price before work begins. Registered as self-employed in Russia; receipt provided.',
      included: 'Includes:',
      select: 'Choose',
      guarantee: 'After delivery, 14 days of free edits (text, photos, colors). Further work by agreement.',
      notes: [
        'We agree on the structure and key flows before work begins. If something needs changing during the prototype stage, I revise it before development at no extra cost.',
        'I’ll confirm the exact price after a short call or message — free of charge.',
      ],
    },
    benefits: {
      kicker: '03 — WHAT YOU GET',
      title: 'What you get',
      intro: 'A clear result, agreed terms, and direct communication with the person building your site.',
      items: [
        'A website that works on phones and computers',
        'Visitors can find information and contact you; checked on both phone and computer',
        'Available on WhatsApp and reply the same day',
        'A fixed price before work begins and a self-employment receipt',
      ],
    },
    process: {
      kicker: '04 — HOW IT WORKS',
      title: 'From the first conversation to handoff',
      intro: 'You know what is happening at each stage and when to expect a result.',
      steps: [
        { title: 'Clarify the task', text: 'I learn about your goal, audience, and the user flows that matter most.' },
        { title: 'Build with AI', text: 'I turn the agreed structure into a working version and check the main flows.' },
        { title: 'Review it manually', text: 'I read the code, fix logic issues, and check the interface against the brief.' },
        { title: 'Test and hand off', text: 'I check responsive behavior and key flows, then hand over the finished result.' },
      ],
      caption: 'Typical timing: 5–7 days for a landing page and 10–14 days for a guide or catalog. I confirm the schedule after reviewing the brief.',
    },
    about: {
      kicker: '05 — ABOUT',
      title: 'A little about me',
      location: 'Omsk, Russia',
      avatarAlt: 'Initials of Vladislav Bulov',
      name: 'Vladislav Bulov',
      description: 'I’m Vladislav, based in Omsk. I build websites for small businesses: landing pages, business sites, guides, and catalogs. I read the code, test key flows, fix issues, and take each site to a working result. I am registered as self-employed in Russia and provide a receipt.',
    },
    contact: {
      kicker: '06 — CONTACT',
      title: 'Let’s discuss your project',
      intro: 'Message me on WhatsApp or call — I reply the same day. Phone:',
      maxAria: (phone) => `Call ${phone}`,
      email: 'Send an email',
      honesty: 'Registered as self-employed in Russia. Receipt provided. Payment by card or Faster Payments System.',
      formKicker: '07 / PROJECT REQUEST',
      formTitle: 'Prefer to leave a request?',
      formIntro: 'Tell me what you need and leave a way to reach you. Requests are submitted through Netlify Forms.',
      form: {
        nameLabel: 'Name',
        namePlaceholder: 'How should I address you?',
        nameRequired: 'Please enter your name.',
        nameTooLong: 'Name must be fewer than 80 characters.',
        nameTooShort: 'Please enter a name with at least two characters.',
        emailLabel: 'Email address',
        emailPlaceholder: 'you@example.com',
        emailRequired: 'Please enter your email address.',
        emailTooLong: 'Email address is too long.',
        emailInvalid: 'Please check the email address.',
        messageLabel: 'Project details',
        messagePlaceholder: 'Briefly describe what you would like to discuss',
        messageRequired: 'Please enter a message.',
        messageTooLong: 'Message must be fewer than 500 characters.',
        messageTooShort: 'Message must contain at least 10 characters.',
        privacy: 'Your name, email, and message are sent through Netlify Forms and are available to the site owner for a reply. Do not include sensitive information.',
        responseNote: 'I’ll reply within a day. If it’s urgent, message me on WhatsApp.',
        honeypot: 'Leave this field empty',
        submit: 'Send request',
        sending: 'Sending request…',
        success: 'Netlify confirmed receipt of your request. I’ll reply to the email you provided.',
        error: 'The request was not confirmed as sent. Please message me on WhatsApp or by email instead.',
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
