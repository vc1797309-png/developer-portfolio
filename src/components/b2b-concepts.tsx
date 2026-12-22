import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { Language } from '../lib/portfolio-copy';

type B2BConcept = {
  id: string;
  title: string;
  industry: string;
  description: string;
  stack: string[];
  roles: string[];
  functions: string[];
  deploymentUrl?: string;
};

const concepts: B2BConcept[] = [
  {
    id: 'irtysh-development',
    title: 'ИртышДевелопмент CRM',
    industry: 'Недвижимость и застройщики',
    description: 'Интерактивная шахматка квартир и участков, таймеры броней (72 часа), защита от дублей риелторов, ипотечный калькулятор и генерация PDF-офферов.',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'PDF', 'S3'],
    roles: ['Руководитель', 'Менеджер', 'Риелтор-партнёр'],
    functions: ['Каталог и шахматка', 'Бронирование', 'Калькулятор', 'PDF-документы'],
  },
  {
    id: 'autocraft-55',
    title: 'AutoCraft 55',
    industry: 'Детейлинг-студии и автосервисы',
    description: 'Цифровой акт приёмки авто с интерактивной схемой повреждений, канбан-доска постов, публичный трекер ремонта с фото “До/После” для клиента и PDF заказ-наряды.',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'SVG-схемы', 'PDF'],
    roles: ['Владелец', 'Мастер-приёмщик', 'Детейлер'],
    functions: ['Канбан-доска', 'Приёмка и акты', 'Фотоотчёт', 'PDF-документы'],
  },
  {
    id: 'omsk-service-pro',
    title: 'ОмскСервис Про',
    industry: 'Выездные бригады: клининг, окна, ремонт',
    description: 'Мульти-отраслевая CRM-трансформер (4 профиля бизнеса), умный квиз-калькулятор, распределение бригад по районам Омска на карте и мобильный экран мастера с фотоотчётом.',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'Карты', 'PWA'],
    roles: ['Владелец', 'Диспетчер', 'Выездной мастер'],
    functions: ['Квиз-калькулятор', 'Распределение бригад', 'Карта', 'Мобильный фотоотчёт'],
  },
  {
    id: 'omsk-delivery-55',
    title: 'ОмскДоставка 55',
    industry: 'Логистика, вода 19л, курьерские службы',
    description: 'Диспетчерская карта Омска по округам, контроль временных окон (SLA), сверка кассы и наложенных платежей курьеров, учёт оборотной тары и публичный трекер посылок.',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'Leaflet Карты', 'PDF'],
    roles: ['Логист', 'Диспетчер', 'Курьер'],
    functions: ['Карта и маршруты', 'SLA и временные окна', 'Сверка платежей', 'Трекер заказов'],
    deploymentUrl: 'https://omsk-delivery-55-euv5muuvnq-ey.a.run.app/',
  },
  {
    id: 'omsk-spectech',
    title: 'ОмскСпецТех',
    industry: 'Портал аренды спецтехники и грузоперевозок',
    description: 'B2B-агрегатор спецтехники в Омске: поиск на карте с расчётом подачи, автоподстановка реквизитов юрлица по ИНН (DaData), личные кабинеты заказчика и владельца техники, генерация PDF-счёта.',
    stack: ['FastAPI', 'PostgreSQL', 'Alpine.js', 'Яндекс.Карты', 'DaData'],
    roles: ['Заказчик', 'Владелец техники', 'Админ'],
    functions: ['Каталог и поиск', 'Карта и расчёт подачи', 'Личные кабинеты', 'PDF-документы'],
  },
];

const english: Record<string, Pick<B2BConcept, 'title' | 'industry' | 'description' | 'roles' | 'functions'>> = {
  'irtysh-development': {
    title: 'ИртышДевелопмент CRM', industry: 'Real estate and developers',
    description: 'Interactive apartment and land availability board, 72-hour reservation timers, duplicate-agent protection, mortgage calculator, and PDF offer generation.',
    roles: ['Director', 'Manager', 'Partner realtor'], functions: ['Inventory board', 'Reservations', 'Calculator', 'PDF documents'],
  },
  'autocraft-55': {
    title: 'AutoCraft 55', industry: 'Detailing studios and auto repair shops',
    description: 'Digital vehicle intake form with interactive damage diagram, service-bay kanban board, public repair tracker with before/after photos for customers, and PDF work orders.',
    roles: ['Owner', 'Service advisor', 'Detailer'], functions: ['Kanban board', 'Vehicle intake', 'Photo report', 'PDF documents'],
  },
  'omsk-service-pro': {
    title: 'ОмскСервис Про', industry: 'Mobile teams: cleaning, windows, repairs',
    description: 'Multi-industry CRM transformer (4 business profiles), smart quiz calculator, team allocation by Omsk district on a map, and a mobile technician screen with photo reports.',
    roles: ['Owner', 'Dispatcher', 'Field technician'], functions: ['Quiz calculator', 'Team allocation', 'Map', 'Mobile photo report'],
  },
  'omsk-delivery-55': {
    title: 'ОмскДоставка 55', industry: 'Logistics, 19-litre water, courier services',
    description: 'Omsk district dispatch map, SLA time-window tracking, courier cash and COD reconciliation, returnable-container tracking, and public parcel tracker.',
    roles: ['Logistics manager', 'Dispatcher', 'Courier'], functions: ['Map and routes', 'SLA time windows', 'Payment reconciliation', 'Order tracking'],
  },
  'omsk-spectech': {
    title: 'ОмскСпецТех', industry: 'Heavy equipment rental and freight portal',
    description: 'Omsk B2B equipment aggregator: map search with delivery-cost calculation, company details autofill by tax ID (DaData), customer and equipment-owner accounts, and PDF invoice generation.',
    roles: ['Customer', 'Equipment owner', 'Admin'], functions: ['Catalog and search', 'Map and delivery estimate', 'User accounts', 'PDF documents'],
  },
};

function makeWhatsappUrl(title: string, language: Language) {
  const message = language === 'ru'
    ? `Здравствуйте! Хочу обсудить адаптацию концепта «${title}» под процессы моего бизнеса.`
    : `Hello! I’d like to discuss adapting the “${title}” concept to my business processes.`;
  return `https://wa.me/79955152981?text=${encodeURIComponent(message)}`;
}

export default function B2BConcepts({ language }: { language: Language }) {
  const [roleFilter, setRoleFilter] = useState('all');
  const [functionFilter, setFunctionFilter] = useState('all');
  const [selected, setSelected] = useState<B2BConcept | null>(null);
  const allRoles = useMemo(() => [...new Set(concepts.flatMap((item) => language === 'ru' ? item.roles : english[item.id].roles))], [language]);
  const allFunctions = useMemo(() => [...new Set(concepts.flatMap((item) => language === 'ru' ? item.functions : english[item.id].functions))], [language]);
  const visible = concepts.filter((item) => {
    const localized = language === 'ru' ? item : { ...item, ...english[item.id] };
    return (roleFilter === 'all' || localized.roles.includes(roleFilter))
      && (functionFilter === 'all' || localized.functions.includes(functionFilter));
  });
  const isRu = language === 'ru';
  const localizedSelected = selected && (isRu ? selected : { ...selected, ...english[selected.id] });

  return (
    <section className="section b2b-showcase" id="b2b-concepts" aria-labelledby="b2b-heading" data-testid="section-b2b-concepts">
      <div className="container">
        <div className="b2b-heading">
          <div>
          <p className="b2b-kicker">{isRu ? 'КОНЦЕПТЫ B2B И CRM' : 'B2B & CRM CONCEPTS'}</p>
            <h2 id="b2b-heading">{isRu
              ? 'Концепции CRM-систем, порталов и сервисов с личным кабинетом'
              : 'CRM, portal, and service concepts with user accounts'}</h2>
          </div>
          <p>{isRu
            ? 'Пять концептов для учёта, заявок и работы сотрудников — как альтернатива ежемесячному тарифу CRM-сервиса. Возможное решение можно развернуть на вашем сервере и передать с исходниками; расходы на сервер и внешние сервисы обсуждаются отдельно.'
            : 'Five concepts for managing records, requests, and staff workflows—as an alternative to a recurring CRM subscription. A custom solution can be deployed on your server with source files handed over; server and third-party service costs are separate.'}</p>
        </div>
        <div className="b2b-filters" role="group" aria-label={isRu ? 'Фильтры концептов' : 'Concept filters'}>
          <label>
            <span>{isRu ? 'Роль' : 'Role'}</span>
            <span className="b2b-select-wrap"><select value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)} data-testid="select-b2b-role">
              <option value="all">{isRu ? 'Все роли' : 'All roles'}</option>
              {allRoles.map((role) => <option key={role} value={role}>{role}</option>)}
            </select><ChevronDown size={15} /></span>
          </label>
          <label>
            <span>{isRu ? 'Функция' : 'Function'}</span>
            <span className="b2b-select-wrap"><select value={functionFilter} onChange={(event) => setFunctionFilter(event.target.value)} data-testid="select-b2b-function">
              <option value="all">{isRu ? 'Все функции' : 'All functions'}</option>
              {allFunctions.map((fn) => <option key={fn} value={fn}>{fn}</option>)}
            </select><ChevronDown size={15} /></span>
          </label>
          <span className="b2b-result-count" aria-live="polite" data-testid="text-b2b-result-count">{visible.length} / 5 {isRu ? 'концептов' : 'concepts'}</span>
        </div>
        {visible.length ? <div className="b2b-grid">
          {visible.map((item, index) => {
            const text = isRu ? item : { ...item, ...english[item.id] };
            return <article className="b2b-card" key={item.id} data-testid={`card-b2b-${item.id}`}>
              <div className="b2b-card-top"><span>0{index + 1} / CONCEPT</span><span className="b2b-status"><i />{isRu ? 'Концепт' : 'Concept'}</span></div>
              <div className={`b2b-mini-ui b2b-mini-${item.id}`} aria-hidden="true">
                <div className="mini-sidebar"><b>VB</b><i /><i /><i /><i /></div>
                <div className="mini-content"><div className="mini-topline"><span>{text.title}</span><b>{isRu ? 'Обзор' : 'Overview'}</b></div><div className="mini-metrics"><i /><i /><i /></div><div className="mini-workspace"><i /><i /><i /><i /></div></div>
              </div>
              <div className="b2b-card-body">
                <p className="b2b-industry">{text.industry}</p>
                <h3>{text.title}</h3>
                <p className="b2b-description">{text.description}</p>
                <div className="b2b-role-list"><span>{isRu ? 'Роли' : 'Roles'}</span>{text.roles.map((role) => <b key={role}>{role}</b>)}</div>
                <div className="b2b-function-list"><span>{isRu ? 'Функции концепта' : 'Concept functions'}</span>{text.functions.map((fn) => <b key={fn}>{fn}</b>)}</div>
                <div className="b2b-stack">{item.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className="b2b-actions">
                  <button type="button" onClick={() => setSelected(item)} data-testid={`button-view-b2b-concept-${item.id}`}>
                    {isRu ? 'Посмотреть концепт' : 'View concept'} <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                  {item.deploymentUrl && <a
                    href={item.deploymentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`link-deploy-b2b-concept-${item.id}`}
                  >
                    {isRu ? 'Открыть деплой' : 'Open deployment'} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>}
                  <a href={makeWhatsappUrl(text.title, language)} target="_blank" rel="noopener noreferrer" data-testid={`link-adapt-b2b-concept-${item.id}`}>
                    {isRu ? 'Заказать адаптацию' : 'Order adaptation'}
                  </a>
                </div>
              </div>
            </article>;
          })}
        </div> : <div className="b2b-empty" data-testid="text-b2b-empty">{isRu ? 'Нет концептов с такими фильтрами. Измените роль или функцию.' : 'No concepts match these filters. Change the role or function.'}</div>}
        <div className="b2b-benefit" data-testid="text-b2b-planned-scope">
          <strong>{isRu ? 'Что можно заложить в будущую систему' : 'What a future system can include'}</strong>
          <p>{isRu
            ? 'Личные кабинеты с разграничением прав, база данных, PDF-документы, уведомления в Telegram и хранение фотографий. Срок 7–14 дней — ориентир после согласования объёма и интеграций.'
            : 'User accounts with role-based access, a database, PDF documents, Telegram notifications, and photo storage. The 7–14 day timeline is an estimate after the scope and integrations are agreed.'}</p>
        </div>
        <p className="b2b-note" data-testid="text-b2b-note">{isRu
          ? 'Это концептуальные сценарии, а не утверждение о внедрении всех систем. Для «ОмскДоставка 55» доступен отдельный развёрнутый просмотр; функции, роли и интеграции указаны как предлагаемая область разработки, а финальный состав, сроки, сервер и сторонние сервисы согласуем отдельно.'
          : 'These are concept scenarios, not claims that every system has been implemented. A separate deployed preview is available for OmskDostavka 55; features, roles, and integrations are proposed scope, with final scope, timeline, hosting, and third-party services agreed separately.'}</p>
      </div>
      {localizedSelected && <Dialog open onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="b2b-modal" closeLabel={isRu ? 'Закрыть концепт' : 'Close concept'} data-testid="dialog-b2b-concept">
          <DialogHeader className="b2b-modal-header">
            <p className="b2b-kicker">{isRu ? 'КОНЦЕПТ ИНТЕРФЕЙСА · ПРЕДЛАГАЕМЫЙ СЦЕНАРИЙ' : 'INTERFACE CONCEPT · PROPOSED SCENARIO'}</p>
            <DialogTitle className="b2b-modal-title">{localizedSelected.title}</DialogTitle>
            <DialogDescription className="b2b-modal-description">{localizedSelected.description}</DialogDescription>
          </DialogHeader>
          <div className="b2b-preview-window">
            <div className="preview-window-bar"><span /><span /><span /><b>{localizedSelected.title} · {isRu ? 'Предпросмотр концепта' : 'Concept preview'}</b></div>
            <div className="preview-app">
              <aside><strong>VB</strong><span>{isRu ? 'Обзор' : 'Overview'}</span><span>{isRu ? 'Рабочая область' : 'Workspace'}</span><span>{isRu ? 'Отчёты' : 'Reports'}</span></aside>
              <div className="preview-main"><div className="preview-title"><div><small>{isRu ? 'РАБОЧИЙ СЦЕНАРИЙ' : 'WORKSPACE SCENARIO'}</small><h3>{localizedSelected.title}</h3></div><em>{isRu ? 'Концепт' : 'Concept'}</em></div>
                <div className="preview-stats"><div><small>{isRu ? 'Активные записи' : 'Active records'}</small><b>24</b><i /></div><div><small>{isRu ? 'На сегодня' : 'Today'}</small><b>08</b><i /></div><div><small>{isRu ? 'В работе' : 'In progress'}</small><b>12</b><i /></div></div>
                <div className="preview-table"><div><b>{isRu ? 'Последние активности' : 'Recent activity'}</b><small>{isRu ? 'ДЕМОНСТРАЦИОННЫЕ ДАННЫЕ' : 'SAMPLE DATA'}</small></div>{[1, 2, 3].map((row) => <p key={row}><i />{isRu ? ['Новая заявка', 'Обновление статуса', 'Подготовка документа'][row - 1] : ['New inquiry', 'Status update', 'Document preparation'][row - 1]}<span>{isRu ? 'В плане' : 'Proposed'}</span></p>)}</div>
              </div>
            </div>
          </div>
          <div className="b2b-modal-detail"><div><h3>{isRu ? 'Роли в сценарии' : 'Scenario roles'}</h3><p>{localizedSelected.roles.join(' · ')}</p></div><div><h3>{isRu ? 'Функции концепта' : 'Concept functions'}</h3><p>{localizedSelected.functions.join(' · ')}</p></div><div><h3>{isRu ? 'Предлагаемый стек' : 'Proposed stack'}</h3><p>{selected.stack.join(' · ')}</p></div></div>
          <p className="b2b-modal-caveat"><Check size={16} />{isRu ? 'Это самостоятельный HTML/CSS предпросмотр концепта. Указанные процессы и интеграции не представлены как уже реализованные.' : 'This is an original HTML/CSS concept preview. The listed workflows and integrations are not represented as already implemented.'}</p>
          <a className="b2b-modal-cta" href={makeWhatsappUrl(localizedSelected.title, language)} target="_blank" rel="noopener noreferrer" data-testid="link-b2b-modal-adaptation">
            {isRu ? 'Заказать адаптацию' : 'Order adaptation'} <ArrowUpRight size={16} />
          </a>
        </DialogContent>
      </Dialog>}
    </section>
  );
}
