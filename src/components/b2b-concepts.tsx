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
    description: 'Убирает путаницу в бронях и защищает комиссию: система фиксирует клиента за риелтором на 30 дней и формирует PDF-оффер за 10 секунд.',
    descriptionEn: 'Prevents booking mix-ups and protects commissions: the system assigns a client to an agent for 30 days and creates a PDF offer in 10 seconds.',
    stack: ['Каталог объектов', 'Брони', 'Ипотека', 'PDF'],
    stackEn: ['Property catalog', 'Reservations', 'Mortgage', 'PDF'],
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
    description: 'Снижает споры при выдаче авто: мастер фиксирует сколы на схеме кузова при приёмке, а клиент видит фото «до/после» и согласует допработы со смартфона.',
    descriptionEn: 'Reduces disputes at handoff: the technician marks damage on the intake diagram, while customers review before-and-after photos and approve extra work on a phone.',
    stack: ['Приёмка', 'Канбан постов', 'Фотоотчёт', 'Заказ-наряд'],
    stackEn: ['Vehicle intake', 'Bay kanban', 'Photo report', 'Work order'],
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
    description: 'Помогает распределять заказы по округам Омска без холостых пробегов, учитывает оборотную тару и напоминает клиентам о повторном заказе.',
    descriptionEn: 'Assigns orders across Omsk districts to reduce empty trips, tracks returnable containers, and reminds customers when it is time to reorder.',
    stack: ['4 профиля', 'Расчёт заявки', 'Бригады', 'Мобильный отчёт'],
    stackEn: ['4 profiles', 'Quote calculator', 'Field teams', 'Mobile report'],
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
    description: 'Закрывает кассовые разрывы в конце смены: курьер отмечает вручение с фото, а логист видит сверку наличных и соблюдение окон доставки в реальном времени.',
    descriptionEn: 'Helps close out each shift: couriers record delivery with a photo, while dispatchers see cash reconciliation and delivery-window compliance in real time.',
    stack: ['Маршруты', 'Окна доставки', 'Сверка оплат', 'Трекер'],
    stackEn: ['Routes', 'Delivery windows', 'Payment reconciliation', 'Order tracker'],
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
    description: 'Сокращает время выставления счёта до 1 минуты: реквизиты ЮЛ/ИП подтягиваются по ИНН, а карта Омска сразу рассчитывает стоимость подачи.',
    descriptionEn: 'Cuts invoice preparation to one minute: company details are filled from the tax ID, and the Omsk map immediately estimates delivery cost.',
    stack: ['Каталог и карта', 'Расчёт подачи', 'DaData', 'PDF-счёт'],
    stackEn: ['Catalog & map', 'Delivery estimate', 'DaData', 'PDF invoice'],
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
    description: 'Объединяет витрину с 2D-конструктором кухонь и цеховую ERP/CRM: заказ с сайта сразу попадает в Канбан цеха, резервирует ЛДСП/фурнитуру на складе, строит 2D-карту раскроя листа и обновляет статус в трекере клиента.',
    descriptionEn: 'Combines a storefront with a 2D kitchen configurator and workshop ERP/CRM: website orders enter the shop Kanban, reserve boards and hardware, generate a 2D sheet-cutting layout, and update the customer tracker.',
    stack: ['2D-конструктор', 'Раскрой ЧПУ', 'Склад и резерв', 'Трекер договора'],
    stackEn: ['2D configurator', 'CNC cutting', 'Inventory & reservations', 'Order tracker'],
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
    description: 'Убирает потери заказов между клиникой и зуботехнической лабораторией: врач отправляет коронку в работу прямо из интерактивной зубной формулы в 2 клика, а администратор сразу получает сигнал о готовности без переписок в WhatsApp.',
    descriptionEn: 'Prevents orders from getting lost between a clinic and dental lab: a dentist submits a crown from the interactive tooth chart in two clicks, and the administrator gets a readiness update without WhatsApp back-and-forth.',
    stack: ['Расписание', 'Зубная формула', 'Лаборатория', 'Склад и 152-ФЗ'],
    stackEn: ['Scheduling', 'Dental chart', 'Lab workflow', 'Inventory & 152-FZ'],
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
