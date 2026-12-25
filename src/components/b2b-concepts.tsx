import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import type { Language } from '../lib/portfolio-copy';

type System = {
  id: string;
  title: string;
  industry: string;
  industryEn: string;
  description: string;
  descriptionEn: string;
  stack: string[];
  stackEn: string[];
  replaces: string;
  replacesEn: string;
  previewLabel: string;
  previewLabelEn: string;
  metrics: [string, string, string];
  rows: [string, string, string];
  screenshot?: string;
  screenshotAlt?: string;
  orderMessageRu?: string;
  orderMessageEn?: string;
};

// Keep demo destinations in one place. Replace the #demo-link placeholder once the
// ОмскСпецТех demo URL is available.
const DEMO_URLS: Record<string, string> = {
  'irtysh-development': 'https://irtyshdev-crm-euv5muuvnq-ey.a.run.app/',
  'autocraft-55': 'https://autocraft55-euv5muuvnq-ey.a.run.app/',
  'omsk-service-pro': 'https://omsk-service-pro-euv5muuvnq-ey.a.run.app/',
  'omsk-delivery-55': 'https://omsk-delivery-55-euv5muuvnq-ey.a.run.app/',
  'omsk-spectech': '#demo-link',
  'irtysh-mebel-pro': 'https://irtyshmebel-pro-euv5muuvnq-ey.a.run.app/',
  'dentalflow': 'https://dentalflow-euv5muuvnq-ey.a.run.app/',
};

const systems: System[] = [
  {
    id: 'irtysh-development',
    title: 'ИртышДевелопмент CRM',
    industry: 'Недвижимость',
    industryEn: 'Real estate',
    description: 'Исключает споры между менеджерами и защищает комиссию агентства: система автоматически закрепляет клиента за риелтором на 30 дней, исключает двойные брони квартир и собирает презентацию с расчётом ипотеки в PDF за 10 секунд вместо часа ручной вёрстки.',
    descriptionEn: 'Prevents disputes between agents and protects agency commissions: it assigns each client to an agent for 30 days, prevents duplicate apartment bookings, and creates a mortgage presentation PDF in 10 seconds instead of an hour of manual layout.',
    stack: ['Защита комиссии', 'Без двойных броней', 'PDF-презентация за 10 сек', 'Ипотечный расчёт'],
    stackEn: ['Commission protection', 'No duplicate bookings', 'PDF in 10 sec', 'Mortgage estimate'],
    replaces: 'Заменяет Excel-шахматки, ручную верстку КП и споры в общих чатах.',
    replacesEn: 'Replaces Excel booking grids, manual proposal layout, and disputes in shared chats.',
    previewLabel: 'Объекты и бронирования',
    previewLabelEn: 'Properties & reservations',
    metrics: ['Доступно', 'Брони', 'Заявки'],
    rows: ['Квартиры · Иртыш', 'Участки · Северный', 'Бронь · 18:42'],
    screenshot: 'assets/b2b-demo-irtysh.webp',
  },
  {
    id: 'autocraft-55',
    title: 'AutoCraft 55',
    industry: 'Автосервис',
    industryEn: 'Auto service',
    description: 'Защищает автосервис от необоснованных претензий при выдаче авто и повышает средний чек: приёмщик отмечает царапины на схеме кузова за 1 минуту, а клиент получает фото скрытых дефектов в смартфон и подтверждает допработы в один клик без долгих созвонов.',
    descriptionEn: 'Protects the shop from unfounded handoff claims and helps raise the average invoice: the service advisor marks scratches on a body diagram in one minute, while customers review hidden-damage photos and approve extra work on their phone in one tap.',
    stack: ['Защита от претензий', 'Рост среднего чека', 'Согласование со смартфона', 'Загрузка постов'],
    stackEn: ['Fewer disputes', 'Higher average invoice', 'Mobile approvals', 'Bay utilization'],
    replaces: 'Заменяет бумажные акты осмотра, звонки для согласования и доски на стене.',
    replacesEn: 'Replaces paper inspection forms, approval calls, and wall-mounted boards.',
    previewLabel: 'Загрузка сервиса',
    previewLabelEn: 'Workshop overview',
    metrics: ['В работе', 'На выдачу', 'Посты'],
    rows: ['BMW X5 · Полировка', 'Kia Rio · Диагностика', 'Toyota Camry · Выдача'],
    screenshot: 'assets/b2b-demo-autocraft.webp',
  },
  {
    id: 'omsk-service-pro',
    title: 'ОмскСервис Про',
    industry: 'Выездные услуги',
    industryEn: 'Field services',
    description: 'Снижает затраты на бензин и увеличивает повторные продажи: система группирует заявки по районам Омска без холостых пробегов, контролирует возврат оборотной тары и автоматически напоминает клиентам, когда пора сделать следующий заказ.',
    descriptionEn: 'Cuts fuel costs and supports repeat sales: the system groups requests by Omsk district to reduce empty trips, tracks returnable containers, and automatically reminds customers when it is time to reorder.',
    stack: ['Экономия на ГСМ', 'Автоповтор заказов', 'Контроль тары', 'Маршруты по округам'],
    stackEn: ['Fuel savings', 'Repeat-order reminders', 'Container tracking', 'District routing'],
    replaces: 'Заменяет ручную логистику на карте, тетради учёта тары и потери постоянных клиентов.',
    replacesEn: 'Replaces manual map-based dispatching, container logbooks, and missed repeat business.',
    previewLabel: 'Заявки и бригады',
    previewLabelEn: 'Requests & field teams',
    metrics: ['Новые', 'Бригады', 'Завершено'],
    rows: ['Кировский · Ремонт окна', 'Центральный · Клининг', 'Ленинский · Замер'],
    screenshot: 'assets/b2b-demo-service.webp',
  },
  {
    id: 'omsk-delivery-55',
    title: 'ОмскДоставка 55',
    industry: 'Логистика и доставка',
    industryEn: 'Logistics & delivery',
    description: 'Исключает недостачи в кассе в конце смены и опоздания курьеров: водитель подтверждает вручение фотографией, а логист в реальном времени контролирует окна доставки и видит точную сумму наличных и переводов на руках у каждого сотрудника.',
    descriptionEn: 'Prevents end-of-shift cash shortfalls and late deliveries: drivers confirm handoffs with a photo, while dispatchers track delivery windows in real time and see the exact cash and transfer totals held by each employee.',
    stack: ['Без кассовых разрывов', 'Контроль опозданий', 'Фото вручения', 'Сверка наличных'],
    stackEn: ['Fewer cash shortfalls', 'On-time delivery', 'Delivery photos', 'Cash reconciliation'],
    replaces: 'Заменяет вечерний пересчёт чеков вручную, звонки курьерам и таблицы маршрутов.',
    replacesEn: 'Replaces manual receipt counts at day-end, calls to couriers, and route spreadsheets.',
    previewLabel: 'Маршруты на сегодня',
    previewLabelEn: 'Today’s routes',
    metrics: ['Заказы', 'В пути', 'Окна'],
    rows: ['Маршрут 01 · Центр', 'Маршрут 02 · Левый берег', 'Маршрут 03 · Нефтяники'],
    screenshot: 'assets/b2b-demo-delivery.webp',
  },
  {
    id: 'omsk-spectech',
    title: 'ОмскСпецТех',
    industry: 'Спецтехника и перевозки',
    industryEn: 'Equipment & freight',
    description: 'Помогает забирать срочные заказы быстрее конкурентов: диспетчер вводит ИНН заказчика, система за 5 секунд подтягивает реквизиты, рассчитывает стоимость подачи техники по карте Омска и формирует готовый счёт на оплату в PDF пока клиент ещё на линии.',
    descriptionEn: 'Helps win urgent jobs before competitors: the dispatcher enters the customer’s tax ID, the system retrieves company details in five seconds, estimates equipment delivery on an Omsk map, and prepares a PDF invoice while the customer is still on the phone.',
    stack: ['Счёт за 1 минуту', 'Реквизиты по ИНН', 'Расчёт подачи по Омску', 'Контроль занятости'],
    stackEn: ['Invoice in 1 minute', 'Company details by tax ID', 'Omsk delivery estimate', 'Availability tracking'],
    replaces: 'Заменяет ручное заполнение договоров в Word и долгий просчёт километража.',
    replacesEn: 'Replaces manually prepared Word contracts and lengthy distance calculations.',
    previewLabel: 'Каталог техники',
    previewLabelEn: 'Equipment catalog',
    metrics: ['В каталоге:', 'Заявки:', 'Подача:'],
    rows: ['Автокран · 25 т', 'Самосвал · 20 м³', 'Экскаватор · 1,2 м³'],
  },
  {
    id: 'irtysh-mebel-pro',
    title: 'ИртышМебель Про',
    industry: 'Мебельное производство',
    industryEn: 'Furniture manufacturing',
    description: 'Исключает ошибки замерщиков и простой цеха: клиент сам собирает кухню в 2D-конструкторе на сайте, система мгновенно считает смету, резервирует ЛДСП и фурнитуру на складе и формирует карту раскроя. Заказ уходит в работу без ручного переноса в таблицы и перерасхода материала.',
    descriptionEn: 'Reduces measurement errors and workshop downtime: customers configure a kitchen in the website’s 2D tool, which instantly calculates an estimate, reserves boards and hardware, and creates a cutting plan. Orders move into production without manual spreadsheet entry or excess material use.',
    stack: ['Смета за 2 минуты', 'Защита от перерасхода', 'Авторезерв склада', 'Трекер для клиента'],
    stackEn: ['Estimate in 2 minutes', 'Less material waste', 'Automatic stock reservation', 'Customer tracker'],
    replaces: 'Заменяет связку из 3 сервисов: сайт-калькулятор, Excel-склад и Trello.',
    replacesEn: 'Replaces a three-tool setup: website calculator, Excel inventory, and Trello.',
    previewLabel: 'Конструктор и производство',
    previewLabelEn: 'Configurator & production',
    metrics: ['Заказы', 'В цехе', 'Материалы'],
    rows: ['Кухня · ЛДСП дуб', 'Раскрой · Карта 08', 'Фурнитура · Резерв'],
    screenshot: 'assets/b2b-demo-irtyshmebel-live.webp',
    orderMessageRu: 'Здравствуйте, Владислав! Посмотрел демо «ИртышМебель Про» — хочу обсудить разработку похожего сайта или CRM под моё производство/бизнес в Омске.',
    orderMessageEn: 'Hello, Vladislav! I viewed the IrtyshMebel Pro demo and would like to discuss a similar website or CRM for my manufacturing business in Omsk.',
  },
  {
    id: 'dentalflow',
    title: 'DentalFlow',
    industry: 'Медицина и стоматология',
    industryEn: 'Healthcare & dentistry',
    description: 'Избавляет клинику от накладок с приёмом пациентов и потерь нарядов: врач отправляет заказ на коронку или протез в лабораторию прямо из зубной формулы в 2 клика. Администратор видит точный срок готовности и не переносит визит пациента в последний момент, а история и склад материалов ведутся по требованиям 152-ФЗ.',
    descriptionEn: 'Helps clinics avoid appointment conflicts and lost lab orders: a dentist sends a crown or prosthesis order to the lab directly from the dental chart in two clicks. Administrators see the exact ready date, avoid last-minute appointment changes, and track order history and materials under 152-FZ requirements.',
    stack: ['Без срыва приёмов', 'Заказ в 2 клика', 'Контроль остатков', 'Безопасность 152-ФЗ'],
    stackEn: ['Fewer appointment disruptions', 'Order in 2 clicks', 'Stock tracking', '152-FZ safeguards'],
    replaces: 'Заменяет бумажные заказ-наряды, рабочие чаты в WhatsApp и таблицы учёта материалов.',
    replacesEn: 'Replaces paper lab forms, WhatsApp work chats, and material-tracking spreadsheets.',
    previewLabel: 'Заказы в лабораторию',
    previewLabelEn: 'Lab orders',
    metrics: ['В работе', 'Готово', 'Материалы'],
    rows: ['Коронка · В лаборатории', 'Модель · Готова к выдаче', 'Цирконий · На складе'],
    screenshot: 'assets/b2b-demo-dentalflow.webp',
    screenshotAlt: 'Скриншот интерфейса DentalFlow CRM для стоматологической клиники и лаборатории',
  },
];

const tabs = [
  { id: 'all', ru: `Все системы (${systems.length})`, en: `All systems (${systems.length})`, index: 0 },
  { id: 'irtysh-development', ru: 'Недвижимость', en: 'Real estate', index: 0 },
  { id: 'autocraft-55', ru: 'Автосервис и детейлинг', en: 'Auto service & detailing', index: 1 },
  { id: 'omsk-service-pro', ru: 'Выездные бригады', en: 'Field teams', index: 2 },
  { id: 'omsk-delivery-55', ru: 'Доставка и логистика', en: 'Delivery & logistics', index: 3 },
  { id: 'omsk-spectech', ru: 'Аренда спецтехники', en: 'Equipment rental', index: 4 },
  { id: 'irtysh-mebel-pro', ru: 'Мебельное производство', en: 'Furniture manufacturing', index: 5 },
  { id: 'dentalflow', ru: 'Медицина и стоматология', en: 'Healthcare & dentistry', index: 6 },
];

function makeWhatsappUrl(system: System, language: Language) {
  const message = language === 'ru'
    ? system.orderMessageRu ?? `Здравствуйте! Хочу обсудить систему «${system.title}» для моего бизнеса.`
    : system.orderMessageEn ?? `Hello! I’d like to discuss adapting “${system.title}” for my business.`;
  return `https://wa.me/79955152981?text=${encodeURIComponent(message)}`;
}

function DashboardPreview({ system, language }: { system: System; language: Language }) {
  const isRu = language === 'ru';
  const rows = system.rows;
  return (
      <div className={`b2b-dashboard b2b-dashboard-${system.id}`} aria-hidden="true">
      <div className="b2b-browser-bar">
        <span className="browser-dots"><i /><i /><i /></span>
          <span className="browser-address">{isRu ? 'Визуальный макет интерфейса' : 'Interface preview'}</span>
        <span className="browser-lock" aria-hidden="true"><Check size={10} /></span>
      </div>
      <div className="dashboard-layout">
        <aside className="dashboard-rail" aria-hidden="true">
          <b>VB</b><i className="rail-selected" /><i /><i /><i />
        </aside>
        <div className="dashboard-canvas">
          <div className="dashboard-toolbar">
            <div><small>{isRu ? 'ПРИМЕР ИНТЕРФЕЙСА' : 'INTERFACE EXAMPLE'}</small><b>{isRu ? system.previewLabel : system.previewLabelEn}</b></div>
            <span className="dashboard-avatar">VB</span>
          </div>
          <div className="dashboard-metrics">
            {system.metrics.map((metric, index) => (
              <div key={metric}><small>{isRu ? metric : ['Active', 'Today', 'In progress'][index]}</small><b>{['24', '08', '12'][index]}</b><i style={{ width: `${[72, 44, 59][index]}%` }} /></div>
            ))}
          </div>
          <div className="dashboard-content">
            <div className="dashboard-content-head"><b>{isRu ? 'Последние записи' : 'Recent activity'}</b><span>{isRu ? 'Смотреть все' : 'View all'} <ArrowUpRight size={9} /></span></div>
            {rows.map((row, index) => (
              <div className="dashboard-row" key={row}><i className={`dashboard-row-mark mark-${index}`} /><span>{isRu ? row : ['New request', 'Status updated', 'Document ready'][index]}</span><b>{isRu ? ['Новая', 'В работе', 'Сегодня'][index] : ['New', 'In progress', 'Today'][index]}</b></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function B2BConcepts({ language }: { language: Language }) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const programmaticIndexRef = useRef<number | null>(null);
  const programmaticTimerRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('all');
  const isRu = language === 'ru';
  const assetBase = !isRu && import.meta.env.BASE_URL === './' ? '../' : import.meta.env.BASE_URL;

  const scrollToCard = (index: number, tabId?: string) => {
    const target = Math.max(0, Math.min(systems.length - 1, index));
    programmaticIndexRef.current = target;
    if (programmaticTimerRef.current !== null) window.clearTimeout(programmaticTimerRef.current);
    programmaticTimerRef.current = window.setTimeout(() => { programmaticIndexRef.current = null; }, 750);
    setActiveIndex(target);
    setActiveTab(tabId ?? systems[target].id);
    cardRefs.current[target]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  useEffect(() => {
    const viewport = carouselRef.current;
    if (!viewport) return;
    let frame = 0;
    const syncActiveCard = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const center = viewport.getBoundingClientRect().left + viewport.clientWidth / 2;
        let closest = 0;
        let distance = Infinity;
        cardRefs.current.forEach((card, index) => {
          if (!card) return;
          const bounds = card.getBoundingClientRect();
          const nextDistance = Math.abs(bounds.left + bounds.width / 2 - center);
          if (nextDistance < distance) {
            distance = nextDistance;
            closest = index;
          }
        });
        if (programmaticIndexRef.current !== null) closest = programmaticIndexRef.current;
        else if (viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 3) closest = systems.length - 1;
        else if (viewport.scrollLeft <= 3) closest = 0;
        setActiveIndex(closest);
        setActiveTab((previousTab) => closest === 0 && previousTab === 'all' ? 'all' : systems[closest].id);
      });
    };
    viewport.addEventListener('scroll', syncActiveCard, { passive: true });
    window.addEventListener('resize', syncActiveCard);
    return () => {
      cancelAnimationFrame(frame);
      if (programmaticTimerRef.current !== null) window.clearTimeout(programmaticTimerRef.current);
      viewport.removeEventListener('scroll', syncActiveCard);
      window.removeEventListener('resize', syncActiveCard);
    };
  }, []);

  return (
    <section className="section b2b-showcase" id="b2b-concepts" aria-labelledby="b2b-heading" data-testid="section-b2b-concepts">
      <div className="container">
        <div className="b2b-heading">
          <div>
            <p className="b2b-kicker">{isRu ? '02 — B2B-СИСТЕМЫ И CRM · ОМСК' : '02 — B2B SYSTEMS & CRM · OMSK'}</p>
            <h2 id="b2b-heading">{isRu ? 'Рабочие системы для бизнеса — уже в деле' : 'Business systems that are already at work'}</h2>
          </div>
          <p>{isRu
            ? 'Откройте любую систему в один клик — без регистрации и ввода телефона. Протестируйте интерфейс от лица владельца, менеджера или мастера и оцените, как это заменит таблицы Excel и дорогие подписки. Для «ОмскСпецТех» пока доступен визуальный макет, не живое демо.'
            : 'Open the published systems in one click—no registration or phone number needed. Test demo workflows as an owner, manager, or technician and see how they can replace spreadsheets and costly subscriptions. The OmskSpetsTech card is a mockup, not a public demo.'}</p>
        </div>

        <div className="b2b-tabs" role="group" aria-label={isRu ? 'Отрасли систем' : 'System industries'}>
          {tabs.map((tab) => (
            <button
              className={`b2b-tab${activeTab === tab.id ? ' is-active' : ''}`}
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              onClick={() => {
                if (tab.id === 'all') {
                  scrollToCard(0, 'all');
                } else scrollToCard(tab.index);
              }}
              data-testid={`tab-b2b-${tab.id}`}
            >{isRu ? tab.ru : tab.en}</button>
          ))}
        </div>

        <div className="b2b-carousel-shell">
          <div className="b2b-carousel" ref={carouselRef} role="region" aria-label={isRu ? 'Карусель готовых систем' : 'Ready systems carousel'}>
            {systems.map((system, index) => (
              <article
                className={`b2b-card${activeIndex === index ? ' is-current' : ''}`}
                key={system.id}
                ref={(element) => { cardRefs.current[index] = element; }}
                aria-label={`${String(index + 1).padStart(2, '0')} / ${String(systems.length).padStart(2, '0')} — ${system.title}`}
                data-testid={`card-b2b-${system.id}`}
              >
                <div className="b2b-card-top">
                  <span>{String(index + 1).padStart(2, '0')} <i>/ {String(systems.length).padStart(2, '0')}</i></span>
                  <span className="b2b-status"><i />{system.screenshot
                    ? (isRu ? 'Готовое решение · Живое демо' : 'Ready solution · Live demo')
                    : (isRu ? 'Визуальный макет' : 'Interface mockup')}</span>
                </div>
                <div className="b2b-preview-wrap">
                  {system.screenshot ? (
                    <img
                      className="b2b-live-screenshot"
                      src={`${assetBase}${system.screenshot}`}
                      alt={system.screenshotAlt ?? (isRu ? `Скриншот сайта ${system.title}` : `Screenshot of ${system.title}`)}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <DashboardPreview system={system} language={language} />
                  )}
                  <span className="b2b-industry-badge">{isRu ? system.industry : system.industryEn}</span>
                </div>
                <div className="b2b-card-body">
                  <h3>{system.title}</h3>
                  <p className="b2b-description">{isRu ? system.description : system.descriptionEn}</p>
                  <div className="b2b-stack" aria-label={isRu ? 'Разделы системы' : 'System features'}>
                    {(isRu ? system.stack : system.stackEn).map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <p className="b2b-replaces">
                    <strong>{isRu ? 'Что заменяет:' : 'Replaces:'}</strong>{' '}
                    {isRu ? system.replaces : system.replacesEn}
                  </p>
                  <div className="b2b-actions">
                    <a className="b2b-demo-link" href={DEMO_URLS[system.id]} target={DEMO_URLS[system.id] === '#demo-link' ? undefined : '_blank'} rel={DEMO_URLS[system.id] === '#demo-link' ? undefined : 'noopener noreferrer'} data-testid={`link-demo-b2b-${system.id}`}>
                      {system.screenshot
                        ? (isRu ? 'Открыть живое демо' : 'Open live demo')
                        : (isRu ? 'Смотреть макет' : 'View mockup')} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                    <a className="b2b-order-link" href={makeWhatsappUrl(system, language)} target="_blank" rel="noopener noreferrer" data-testid={`link-order-b2b-${system.id}`}>
                      {isRu ? 'Заказать под мой бизнес' : 'Adapt for my business'}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="b2b-carousel-controls">
            <div className="b2b-carousel-arrows">
              <button type="button" className="b2b-carousel-arrow" onClick={() => scrollToCard(activeIndex - 1)} aria-label={isRu ? 'Предыдущая система' : 'Previous system'} disabled={activeIndex === 0}><ArrowLeft size={17} /></button>
              <button type="button" className="b2b-carousel-arrow" onClick={() => scrollToCard(activeIndex + 1)} aria-label={isRu ? 'Следующая система' : 'Next system'} disabled={activeIndex === systems.length - 1}><ArrowRight size={17} /></button>
            </div>
            <div className="b2b-dots" role="group" aria-label={isRu ? 'Выбрать систему' : 'Choose a system'}>
              {systems.map((system, index) => (
                <button key={system.id} type="button" className={`b2b-dot${activeIndex === index ? ' is-active' : ''}`} onClick={() => scrollToCard(index)} aria-label={`${isRu ? 'Система' : 'System'} ${index + 1}: ${system.title}`} aria-current={activeIndex === index ? 'true' : undefined} />
              ))}
            </div>
          </div>
        </div>

        <div className="b2b-benefit" data-testid="text-b2b-planned-scope">
          <strong>{isRu ? 'Можно адаптировать под процессы компании' : 'Adaptable to your company workflows'}</strong>
          <p>{isRu
            ? 'Состав доработок, сроки, размещение на сервере и подключение внешних сервисов согласуем отдельно после обсуждения задачи.'
            : 'Changes, timeline, hosting, and third-party integrations are agreed separately after we discuss your requirements.'}</p>
        </div>
        <p className="b2b-note" id="demo-link" data-testid="text-b2b-note">{isRu
          ? 'Шесть карточек с живым демо ведут на рабочие приложения с личными кабинетами, базами данных, генерацией PDF и облачным хранилищем — доступные роли можно проверить прямо в браузере. «ОмскСпецТех» пока показан как визуальный макет без публичной ссылки. Состав функций и доступность интеграций подтверждаются для каждого бизнеса отдельно.'
          : 'Six cards open live applications with user accounts, databases, PDF generation, and cloud storage; available roles can be tested in the browser. OmskSpetsTech is currently a visual mockup without a public demo link. Feature scope and integrations are confirmed for each business.'}</p>
      </div>
    </section>
  );
}
