import { useState } from 'react';
import {
  BUSINESS_SAVINGS_ASSUMPTIONS,
  calculateBusinessSavings,
} from '../lib/business-savings-model';
import './business-savings.css';

export type BusinessSavingsLanguage = 'ru' | 'en';

const copy = {
  ru: {
    title: 'Сравнение расходов: облачная CRM и своя система',
    intro: 'Выберите размер команды — график и суммы пересчитаются сразу. Это ориентировочная модель, а не обещание экономии.',
    assumptions: 'Условия расчёта',
    cloud: 'Облачная CRM',
    custom: 'Своя CRM + хостинг',
    perUser: 'за пользователя в месяц',
    development: 'разработка CRM, от',
    hosting: 'хостинг в месяц',
    teamLabel: 'Размер команды',
    people: 'сотрудников',
    horizon: 'Расходы за период',
    year: (years: number) => `За ${years} ${years === 1 ? 'год' : 'года'}`,
    cloudCost: 'Облачная подписка',
    customCost: 'Своя система',
    difference: 'Разница',
    cheaperCustom: 'в пользу своей CRM',
    cheaperCloud: 'облачная CRM дешевле',
    breakEven: (months: number) => `Расчётная окупаемость — около ${months} мес.`,
    noBreakEven: 'За выбранный период точка окупаемости не достигается.',
    chartLabel: (team: number) => `Ориентировочная стоимость облачной подписки и своей CRM для команды из ${team} сотрудников в течение трёх лет`,
    yearAxis: 'лет',
    noteLead: 'Допущения:',
    note: 'в модели заложено 1 200 ₽ за пользователя в месяц, разработка CRM от 39 000 ₽ и хостинг 400 ₽ в месяц. Поддержка, налоги и различия в функциях сервисов не учитываются. Проверьте тарифы выбранного облачного продукта и состав своей CRM перед сравнением.',
  },
  en: {
    title: 'Cost comparison: cloud CRM or your own system',
    intro: 'Choose a team size to recalculate the chart and totals. This is an indicative model, not a promise of savings.',
    assumptions: 'Calculation assumptions',
    cloud: 'Cloud CRM',
    custom: 'Custom CRM + hosting',
    perUser: 'per user per month',
    development: 'CRM development, from',
    hosting: 'hosting per month',
    teamLabel: 'Team size',
    people: 'employees',
    horizon: 'Cost over time',
    year: (years: number) => `Year ${years}`,
    cloudCost: 'Cloud subscription',
    customCost: 'Custom system',
    difference: 'Difference',
    cheaperCustom: 'in favor of custom CRM',
    cheaperCloud: 'cloud CRM costs less',
    breakEven: (months: number) => `Estimated break-even — about ${months} months`,
    noBreakEven: 'The selected period does not reach break-even.',
    chartLabel: (team: number) => `Indicative three-year costs for a cloud subscription and a custom CRM for a team of ${team} employees`,
    yearAxis: 'years',
    noteLead: 'Assumptions:',
    note: 'the model uses RUB 1,200 per user per month, CRM development from RUB 39,000, and RUB 400 monthly hosting. Support, taxes, and feature differences are excluded. Check the selected cloud plan and custom CRM scope before comparing.',
  },
} as const;

function currency(amount: number, language: BusinessSavingsLanguage) {
  return new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-US', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(amount);
}

function compactCurrency(amount: number, language: BusinessSavingsLanguage) {
  const compact = new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(amount);
  return `${compact}${language === 'ru' ? ' ₽' : ' RUB'}`;
}

export default function BusinessSavings({ language = 'ru' }: { language?: BusinessSavingsLanguage }) {
  const t = copy[language];
  const [teamSize, setTeamSize] = useState(5);
  const result = calculateBusinessSavings(teamSize);
  const maxValue = teamSize * BUSINESS_SAVINGS_ASSUMPTIONS.cloudPricePerUserMonth * BUSINESS_SAVINGS_ASSUMPTIONS.horizonMonths;
  const plot = { left: 72, right: 390, top: 18, bottom: 185 };
  const xForMonth = (month: number) => plot.left + (month / BUSINESS_SAVINGS_ASSUMPTIONS.horizonMonths) * (plot.right - plot.left);
  const yForCost = (cost: number) => plot.bottom - (cost / maxValue) * (plot.bottom - plot.top);
  const pointsFor = (key: 'cloudTotal' | 'customTotal') => [0, 12, 24, 36]
    .map((month) => {
      const cost = month === 0
        ? key === 'cloudTotal' ? 0 : BUSINESS_SAVINGS_ASSUMPTIONS.crmDevelopmentPrice
        : calculateBusinessSavings(teamSize).periods.find((period) => period.months === month)?.[key] ?? 0;
      return `${xForMonth(month)},${yForCost(cost)}`;
    })
    .join(' ');
  const exactBreakEvenMonth = result.breakEvenMonths === null
    ? null
    : BUSINESS_SAVINGS_ASSUMPTIONS.crmDevelopmentPrice
      / (result.monthlyCloudPrice - BUSINESS_SAVINGS_ASSUMPTIONS.customHostingPerMonth);
  const breakEvenX = exactBreakEvenMonth === null ? null : xForMonth(exactBreakEvenMonth);
  const breakEvenY = exactBreakEvenMonth === null
    ? null
    : yForCost(exactBreakEvenMonth * result.monthlyCloudPrice);

  return (
    <section className="business-savings" aria-labelledby="business-savings-title" data-testid="business-savings">
      <header className="bs-header">
        <h2 className="bs-title" id="business-savings-title">{t.title}</h2>
        <p className="bs-intro">{t.intro}</p>
        <div className="bs-assumptions" aria-label={t.assumptions} data-testid="savings-assumptions">
          <span><strong>{currency(BUSINESS_SAVINGS_ASSUMPTIONS.cloudPricePerUserMonth, language)}</strong>{t.perUser}</span>
          <span><strong>{currency(BUSINESS_SAVINGS_ASSUMPTIONS.crmDevelopmentPrice, language)}+</strong>{t.development}</span>
          <span><strong>{currency(BUSINESS_SAVINGS_ASSUMPTIONS.customHostingPerMonth, language)}</strong>{t.hosting}</span>
        </div>
      </header>

      <div className="bs-controls">
        <label className="bs-slider-label" htmlFor="savings-team-size">
          <span>{t.teamLabel}</span>
          <output htmlFor="savings-team-size" data-testid="savings-team-value">{teamSize} {t.people}</output>
        </label>
        <input
          className="bs-slider"
          id="savings-team-size"
          type="range"
          min={BUSINESS_SAVINGS_ASSUMPTIONS.minimumTeamSize}
          max={BUSINESS_SAVINGS_ASSUMPTIONS.maximumTeamSize}
          step="1"
          value={teamSize}
          onChange={(event) => setTeamSize(Number(event.currentTarget.value))}
          aria-label={t.teamLabel}
          aria-valuetext={`${teamSize} ${t.people}`}
          data-testid="input-savings-team-size"
        />
        <div className="bs-slider-endpoints" aria-hidden="true">
          <span>{BUSINESS_SAVINGS_ASSUMPTIONS.minimumTeamSize}</span>
          <span>{BUSINESS_SAVINGS_ASSUMPTIONS.maximumTeamSize}</span>
        </div>
      </div>

      <figure className="bs-chart-wrap" data-testid="savings-chart">
        <svg
          className="bs-chart"
          viewBox="0 0 400 226"
          role="img"
          aria-label={t.chartLabel(teamSize)}
        >
          <title>{t.chartLabel(teamSize)}</title>
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = plot.bottom - ratio * (plot.bottom - plot.top);
            return (
              <g key={ratio} className="bs-chart-gridline">
                <line x1={plot.left} x2={plot.right} y1={y} y2={y} />
                <text x={plot.left - 9} y={y + 3} textAnchor="end">{compactCurrency(maxValue * ratio, language)}</text>
              </g>
            );
          })}
          {[0, 12, 24, 36].map((month) => (
            <g key={month} className="bs-chart-x-label">
              <line x1={xForMonth(month)} x2={xForMonth(month)} y1={plot.bottom} y2={plot.bottom + 5} />
              <text x={xForMonth(month)} y={plot.bottom + 19} textAnchor="middle">{month / 12}</text>
            </g>
          ))}
          <polyline className="bs-chart-cloud" points={pointsFor('cloudTotal')} />
          <polyline className="bs-chart-custom" points={pointsFor('customTotal')} />
          {breakEvenX !== null && breakEvenY !== null && (
            <g className="bs-chart-break-even">
              <line x1={breakEvenX} x2={breakEvenX} y1={plot.top} y2={plot.bottom} />
              <circle cx={breakEvenX} cy={breakEvenY} r="4.5" />
            </g>
          )}
          <text className="bs-chart-axis-title" x={(plot.left + plot.right) / 2} y="222" textAnchor="middle">{t.yearAxis}</text>
        </svg>
        <figcaption className="bs-chart-legend">
          <span><i className="is-cloud" />{t.cloud}</span>
          <span><i className="is-custom" />{t.custom}</span>
          {result.breakEvenMonths !== null && <strong data-testid="savings-break-even">{t.breakEven(result.breakEvenMonths)}</strong>}
        </figcaption>
      </figure>

      <section className="bs-period-section" aria-label={t.horizon} data-testid="savings-periods">
        <h3>{t.horizon}</h3>
        <div className="bs-period-grid">
          {result.periods.map(({ months, cloudTotal, customTotal, difference }) => {
            const years = months / 12;
            const isCustomCheaper = difference >= 0;
            return (
              <article className="bs-period-card" key={months} data-testid={`savings-period-${years}`}>
                <h4>{t.year(years)}</h4>
                <dl>
                  <div><dt>{t.cloudCost}</dt><dd>{currency(cloudTotal, language)}</dd></div>
                  <div><dt>{t.customCost}</dt><dd>{currency(customTotal, language)}</dd></div>
                  <div className="bs-period-difference">
                    <dt>{t.difference}</dt>
                    <dd>{difference >= 0 ? '+' : '−'}{currency(Math.abs(difference), language)}</dd>
                  </div>
                </dl>
                <p>{isCustomCheaper ? t.cheaperCustom : t.cheaperCloud}</p>
              </article>
            );
          })}
        </div>
      </section>

      <p className="bs-footnote" data-testid="savings-disclaimer">
        <strong>{t.noteLead}</strong> {t.note}
      </p>
    </section>
  );
}
