import { useMemo, useState } from 'react';
import './calculators.css';

type Language = 'ru' | 'en';
type Category = 'construction' | 'automotive' | 'equipment' | 'furniture' | 'services';

type CalculatorCard = {
  id: string;
  category: Category;
  title: Record<Language, string>;
  description: Record<Language, string>;
  path: string;
};

const DEMO_RUB_PER_USD = 95;

const calculators: CalculatorCard[] = [
  { id: 'remont', category: 'construction', title: { ru: 'Расчёт ремонта квартиры', en: 'Apartment renovation estimate' }, description: { ru: 'Предварительная оценка работ и материалов по площади, типу ремонта и услугам.', en: 'A preliminary estimate for work and materials by area, repair type, and services.' }, path: '/calculators/remont-kvartir' },
  { id: 'detailing', category: 'automotive', title: { ru: 'Расчёт оклейки автомобиля', en: 'Vehicle protection film estimate' }, description: { ru: 'Выберите зоны кузова, тип плёнки и пакет для ориентировочной сметы.', en: 'Select vehicle zones, film type, and a package for an indicative estimate.' }, path: '/calculators/auto-detailing' },
  { id: 'equipment', category: 'equipment', title: { ru: 'Расчёт спецтехники в Омске', en: 'Omsk heavy equipment estimate' }, description: { ru: 'Выберите технику, смены или часы и способ доставки по Омску или за город.', en: 'Choose equipment, shifts or hours, and delivery within Omsk or outside the city.' }, path: '/calculators/spectehnika-omsk' },
  { id: 'furniture', category: 'furniture', title: { ru: 'Расчёт мебели на заказ', en: 'Custom furniture estimate' }, description: { ru: 'Сравните прямую, угловую и П-образную компоновки, фасады и фурнитуру.', en: 'Compare straight, corner, and U-shaped layouts, fronts, and hardware.' }, path: '/calculators/mebel-zakaz' },
  { id: 'fencing', category: 'construction', title: { ru: 'Расчёт забора и ворот', en: 'Fence and gate estimate' }, description: { ru: 'Оцените ограждение по периметру, высоте, материалу и типу ворот.', en: 'Estimate fencing by perimeter, height, material, and gate type.' }, path: '/calculators/zabory-vorota' },
  { id: 'cleaning', category: 'services', title: { ru: 'Расчёт клининга в Омске', en: 'Omsk cleaning estimate' }, description: { ru: 'Укажите тип уборки, площадь, санузлы и дополнительные работы.', en: 'Set the cleaning type, area, bathrooms, and additional tasks.' }, path: '/calculators/cleaning-omsk' },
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
    roiNote: 'Демонстрационный расчёт: стоимость модуля 12 000 ₽, конверсия формы 2,4%, рост на 0,8 п.п. и 35% квалифицированных обращений. Не является прогнозом.',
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
    roiNote: 'Demonstration assumptions: a RUB 12,000 module, 2.4% form conversion, a 0.8-point lift and 35% qualified inquiries. Not a forecast.',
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
    const extraLeads = Math.round(traffic * 0.008);
    const monthlyGross = extraLeads * 0.35 * averageOrder * 0.22;
    const estimatedBuildCost = 12000;
    return { extraLeads, payback: Math.max(1, Math.ceil(estimatedBuildCost / Math.max(monthlyGross, 1))) };
  }, [traffic, averageOrder]);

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
            <div>
              <p className="calc-result-kicker">{copy.extraLeads}</p>
              <strong className="calc-result-number">{estimates.extraLeads}</strong>
              <span className="calc-result-caption">{copy.leadsUnit}</span>
            </div>
            <div>
              <p className="calc-result-kicker">{copy.payback}</p>
              <strong className="calc-result-number">{copy.paybackPrefix} {estimates.payback}</strong>
              <span className="calc-result-caption">{copy.months}</span>
            </div>
            <p className="calc-roi-note">{copy.roiNote}</p>
            <p className="calc-roi-note">{copy.currencyNote}</p>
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
              <a className="calc-catalog-card" href={hrefFor(card.path)} key={card.id} data-testid={`link-calculator-${card.id}`}>
                <div>
                  <span className="calc-card-category">{categories.find((category) => category.id === card.category)?.label[language]}</span>
                  <h3 className="calc-card-title">{card.title[language]}</h3>
                  <p className="calc-card-description">{card.description[language]}</p>
                </div>
                <span className="calc-card-foot"><span>{copy.open}</span><span aria-hidden="true">↗</span></span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
