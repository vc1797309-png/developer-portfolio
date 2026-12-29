import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { calculateCalculatorRoi, calculatorRoiAssumptions } from '@/lib/calculator-roi';
import './calculators.css';

type Language = 'ru' | 'en';
type Category = 'construction' | 'automotive' | 'equipment' | 'furniture' | 'services';

type CalculatorCard = {
  id: string;
  category: Category;
  title: Record<Language, string>;
  description: Record<Language, string>;
  features: Record<Language, string[]>;
  path: string;
};

const DEMO_RUB_PER_USD = 95;

const calculators: CalculatorCard[] = [
  { id: 'remont', category: 'construction', title: { ru: 'Расчёт ремонта квартиры', en: 'Apartment renovation estimate' }, description: { ru: 'Предварительная оценка работ и материалов по площади, типу ремонта и услугам.', en: 'A preliminary estimate for work and materials by area, repair type, and services.' }, features: { ru: ['Пошаговый квиз', 'Работы и материалы', 'Смета в PDF'], en: ['Guided estimate', 'Work and materials', 'PDF estimate'] }, path: '/calculators/remont-kvartir/' },
  { id: 'detailing', category: 'automotive', title: { ru: 'Расчёт оклейки автомобиля', en: 'Vehicle protection film estimate' }, description: { ru: 'Выберите зоны кузова, тип плёнки и пакет для ориентировочной сметы.', en: 'Select vehicle zones, film type, and a package for an indicative estimate.' }, features: { ru: ['Зоны кузова', 'Плёнка и опции', 'Прайс в админке'], en: ['Vehicle zones', 'Film and add-ons', 'Editable pricing'] }, path: '/calculators/auto-detailing/' },
  { id: 'equipment', category: 'equipment', title: { ru: 'Расчёт аренды спецтехники', en: 'Heavy equipment rental estimate' }, description: { ru: 'Выберите технику, смены или часы и зону подачи: по городу или за его пределами.', en: 'Choose equipment, shifts or hours, and dispatch zone: within the city or outside it.' }, features: { ru: ['Смены и часы', 'Подача по зоне', 'Смета в PDF'], en: ['Shifts and hours', 'Zone-based dispatch', 'PDF estimate'] }, path: '/calculators/spectehnika-omsk/' },
  { id: 'furniture', category: 'furniture', title: { ru: 'Расчёт мебели на заказ', en: 'Custom furniture estimate' }, description: { ru: 'Сравните прямую, угловую и П-образную компоновки, фасады и фурнитуру.', en: 'Compare straight, corner, and U-shaped layouts, fronts, and hardware.' }, features: { ru: ['Три планировки', 'Фасады и фурнитура', 'Настраиваемый прайс'], en: ['Three layouts', 'Fronts and hardware', 'Editable pricing'] }, path: '/calculators/mebel-zakaz/' },
  { id: 'fencing', category: 'construction', title: { ru: 'Расчёт забора и ворот', en: 'Fence and gate estimate' }, description: { ru: 'Оцените ограждение по периметру, высоте, материалу и типу ворот.', en: 'Estimate fencing by perimeter, height, material, and gate type.' }, features: { ru: ['Материалы и монтаж', 'Ворота и калитка', 'Смета в PDF'], en: ['Materials and installation', 'Gate and wicket', 'PDF estimate'] }, path: '/calculators/zabory-vorota/' },
  { id: 'cleaning', category: 'services', title: { ru: 'Расчёт стоимости клининга', en: 'Cleaning service estimate' }, description: { ru: 'Укажите город, зону выезда, тип уборки, площадь и дополнительные работы.', en: 'Set the city, service zone, cleaning type, area, and additional tasks.' }, features: { ru: ['Город и зона выезда', 'Дополнительные услуги', 'Время бригады'], en: ['City and service zone', 'Additional services', 'Crew time estimate'] }, path: '/calculators/cleaning-omsk/' },
];

const categories: { id: 'all' | Category; label: Record<Language, string> }[] = [
  { id: 'all', label: { ru: 'Все (6)', en: 'All (6)' } },
  { id: 'construction', label: { ru: 'Строительство и ремонт', en: 'Construction & renovation' } },
  { id: 'automotive', label: { ru: 'Автобизнес', en: 'Automotive' } },
  { id: 'equipment', label: { ru: 'Спецтехника', en: 'Heavy equipment' } },
  { id: 'furniture', label: { ru: 'Мебель', en: 'Furniture' } },
  { id: 'services', label: { ru: 'Услуги', en: 'Services' } },
];

const labels = {
  ru: {
    eyebrow: 'Инструменты для бизнеса',
    title: 'Калькуляторы для оценки проекта',
    intro: 'Интерактивные примеры помогают собрать исходные параметры и получить понятную предварительную оценку. Итог зависит от выбранных настроек.',
    roiTitle: 'Оцените эффект от калькулятора на сайте',
    roiCopy: 'Измените входные данные — результат пересчитается автоматически.',
    traffic: 'Посетителей сайта в месяц',
    order: 'Средний чек',
    extraLeads: 'Дополнительные обращения',
    leadsUnit: 'ориентировочно в месяц',
    payback: 'Окупаемость разработки',
    months: 'мес.',
    roiFormula: 'Формула: обращения = трафик × 0,8 п.п.; вклад = обращения × 35% квалифицированных × средний чек × 22% маржи; срок = стоимость модуля ÷ вклад за месяц.',
    roiNote: 'Модель условно считает каждое квалифицированное обращение заказом. Фактическая конверсия в продажу, расходы и сезонность не учитываются; это не прогноз.',
    moduleCost: 'от 12 000 ₽',
    requestCalculator: 'Внедрить такой калькулятор',
    adminDemo: 'Посмотреть режим админки',
    adminBadge: 'Демо-админка цен',
    requestTitle: 'Хочу внедрить калькулятор на сайт',
    requestTraffic: 'Посетителей в месяц',
    requestOrder: 'Средний чек',
    requestLeads: 'Дополнительные обращения по модели',
    requestPayback: 'Расчётная окупаемость',
    collectionTitle: 'Подберите калькулятор',
    collectionCopy: 'Все шесть калькуляторов доступны для интерактивной настройки. Суммы демонстрационные и редактируются в режиме администрирования.',
    open: 'Открыть калькулятор',
    paybackPrefix: 'около',
    currencyNote: 'Английская версия показывает ориентировочный эквивалент по фиксированному курсу 95 ₽/$, не курсу реального времени.',
  },
  en: {
    eyebrow: 'Business tools',
    title: 'Calculators for project estimates',
    intro: 'Interactive examples help gather project details and provide a clear preliminary estimate. The result depends on selected settings.',
    roiTitle: 'Estimate the effect of a website calculator',
    roiCopy: 'Adjust the inputs and the estimate updates automatically.',
    traffic: 'Monthly website visitors',
    order: 'Average order value',
    extraLeads: 'Additional inquiries',
    leadsUnit: 'estimated per month',
    payback: 'Development payback',
    months: 'months',
    roiFormula: 'Formula: inquiries = traffic × 0.8 pp; contribution = inquiries × 35% qualified × average order × 22% margin; payback = module cost ÷ monthly contribution.',
    roiNote: 'The model provisionally treats every qualified inquiry as an order. Actual sales conversion, expenses, and seasonality are excluded; this is not a forecast.',
    moduleCost: 'from $126',
    requestCalculator: 'Add a calculator like this',
    adminDemo: 'Preview pricing admin',
    adminBadge: 'Demo price admin',
    requestTitle: 'I want to add a calculator to my website',
    requestTraffic: 'Monthly visitors',
    requestOrder: 'Average order',
    requestLeads: 'Additional inquiries in this model',
    requestPayback: 'Estimated payback',
    collectionTitle: 'Choose a calculator',
    collectionCopy: 'All six calculators are interactive. Demonstration rates can be changed in the admin mode.',
    open: 'Open calculator',
    paybackPrefix: 'about',
    currencyNote: 'The English version shows an approximate equivalent at a fixed RUB 95/USD rate, not a live rate.',
  },
} as const;

export type CalculatorCatalogPageProps = {
  language: Language;
  hrefFor: (path: string) => string;
};

function useAnimatedInteger(target: number) {
  const [value, setValue] = useState(target);
  const previous = useRef(target);

  useEffect(() => {
    const from = previous.current;
    previous.current = target;
    if (from === target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    const startedAt = performance.now();
    let frame = 0;
    const animate = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / 280);
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round(from + (target - from) * eased));
      if (progress < 1) frame = window.requestAnimationFrame(animate);
    };
    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [target]);

  return value;
}

function formatNumber(value: number, language: Language) {
  return new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-US', { maximumFractionDigits: 0 }).format(value);
}

function money(value: number, language: Language, currency = false) {
  const displayValue = language === 'ru' || !currency ? value : Math.round(value / DEMO_RUB_PER_USD);
  return new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-US', currency
    ? { style: 'currency', currency: language === 'ru' ? 'RUB' : 'USD', maximumFractionDigits: 0 }
    : { maximumFractionDigits: 0 },
  ).format(displayValue);
}

export function CalculatorCatalogPage({ language, hrefFor }: CalculatorCatalogPageProps) {
  const copy = labels[language];
  const [traffic, setTraffic] = useState(4200);
  const [averageOrder, setAverageOrder] = useState(48500);
  const [activeCategory, setActiveCategory] = useState<'all' | Category>('all');

  const estimates = useMemo(() => {
    return calculateCalculatorRoi(traffic, averageOrder);
  }, [traffic, averageOrder]);
  const animatedLeads = useAnimatedInteger(estimates.extraInquiries);
  const animatedPayback = useAnimatedInteger(estimates.paybackMonths);
  const moduleCost = money(calculatorRoiAssumptions.moduleCostRub, language, true);
  const requestMessage = [
    copy.requestTitle,
    `${copy.requestTraffic}: ${money(traffic, language)}`,
    `${copy.requestOrder}: ${money(averageOrder, language, true)}`,
    `${copy.requestLeads}: ${formatNumber(estimates.extraInquiries, language)} ${copy.leadsUnit}`,
    `${copy.requestPayback}: ${formatNumber(estimates.paybackMonths, language)} ${copy.months}`,
    `${language === 'ru' ? 'Ориентир по модулю' : 'Module estimate'}: ${moduleCost}`,
  ].join('\n');
  const contactRequestHref = hrefFor(`/?calculator_request=${encodeURIComponent(requestMessage)}#contact`);

  const shownCards = calculators.filter((card) => activeCategory === 'all' || card.category === activeCategory);

  return (
    <main className="calc-page">
      <div className="calc-shell">
        <header>
          <p className="calc-eyebrow">{copy.eyebrow}</p>
          <h1 className="calc-heading">{copy.title}</h1>
          <p className="calc-intro">{copy.intro}</p>
        </header>

        <section className="calc-panel calc-roi" aria-labelledby="calc-roi-title">
          <div>
            <h2 className="calc-section-title" id="calc-roi-title">{copy.roiTitle}</h2>
            <p className="calc-section-copy">{copy.roiCopy}</p>
            <div className="calc-roi-controls">
              <label>
                <span className="calc-range-head">
                  <span className="calc-range-label">{copy.traffic}</span>
                  <span className="calc-range-value" data-testid="text-roi-traffic">{money(traffic, language)}</span>
                </span>
                <input className="calc-range" type="range" min="500" max="20000" step="100" value={traffic}
                  onChange={(event) => setTraffic(Number(event.currentTarget.value))}
                  aria-label={copy.traffic} data-testid="input-roi-traffic" />
              </label>
              <label>
                <span className="calc-range-head">
                  <span className="calc-range-label">{copy.order}</span>
                  <span className="calc-range-value" data-testid="text-roi-order">{money(averageOrder, language, true)}</span>
                </span>
                <input className="calc-range" type="range" min="5000" max="250000" step="2500" value={averageOrder}
                  onChange={(event) => setAverageOrder(Number(event.currentTarget.value))}
                  aria-label={copy.order} data-testid="input-roi-order" />
              </label>
            </div>
          </div>
          <div className="calc-roi-result" aria-live="polite" data-testid="status-roi-estimate">
            <div className="calc-metric-card" data-testid="card-roi-leads">
              <p className="calc-result-kicker">{copy.extraLeads}</p>
              <strong className="calc-result-number">{formatNumber(animatedLeads, language)}</strong>
              <span className="calc-result-caption">{copy.leadsUnit}</span>
            </div>
            <div className="calc-metric-card" data-testid="card-roi-payback">
              <p className="calc-result-kicker">{copy.payback}</p>
              <strong className="calc-result-number">{copy.paybackPrefix} {formatNumber(animatedPayback, language)}</strong>
              <span className="calc-result-caption">{copy.months}</span>
            </div>
            <p className="calc-roi-formula">{copy.roiFormula.replace('стоимость модуля', moduleCost).replace('module cost', moduleCost)}</p>
            <p className="calc-roi-note">{copy.roiNote} {copy.currencyNote}</p>
            <div className="calc-roi-actions">
              <a className="calc-button calc-button-primary" href={contactRequestHref} data-testid="link-roi-request">
                {copy.requestCalculator} · {copy.moduleCost} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a className="calc-button" href={hrefFor(`${language === 'en' ? '/en' : ''}/calculators/remont-kvartir/?mode=admin`)} data-testid="link-roi-admin-demo">
                {copy.adminDemo} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="calc-list-title">
          <h2 className="calc-section-title" id="calc-list-title">{copy.collectionTitle}</h2>
          <p className="calc-section-copy">{copy.collectionCopy}</p>
          <div className="calc-filter-list" role="group" aria-label={language === 'ru' ? 'Фильтр по нише' : 'Filter by industry'}>
            {categories.map((category) => (
              <button key={category.id} type="button" className="calc-filter"
                aria-pressed={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
                data-testid={`button-filter-${category.id}`}>
                {category.label[language]}
              </button>
            ))}
          </div>
          <div className="calc-catalog-grid" aria-live="polite">
            {shownCards.map((card) => (
              <a className="calc-catalog-card" href={hrefFor(language === 'en' ? `/en${card.path}` : card.path)} key={`${activeCategory}-${card.id}`} data-testid={`link-calculator-${card.id}`}>
                <div>
                  <span className="calc-card-category">{categories.find((category) => category.id === card.category)?.label[language]}</span>
                  <h3 className="calc-card-title">{card.title[language]}</h3>
                  <p className="calc-card-description">{card.description[language]}</p>
                  <div className="calc-card-feature-list" aria-label={language === 'ru' ? 'Функции калькулятора' : 'Calculator features'}>
                    {card.features[language].map((feature) => <span className="calc-card-feature" key={feature}>{feature}</span>)}
                  </div>
                </div>
                <div className="calc-card-footer">
                  <span className="calc-admin-badge">{copy.adminBadge}</span>
                  <span className="calc-card-foot"><span>{copy.open}</span><ArrowUpRight size={15} aria-hidden="true" /></span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
