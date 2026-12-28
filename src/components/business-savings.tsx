import './business-savings.css';

export type BusinessSavingsLanguage = 'ru' | 'en';
const TEAM_SIZES = [5, 7, 10] as const;
const CLOUD_PER_USER_MONTH = 1200;
const CUSTOM_DEVELOPMENT = 39000;
const CUSTOM_HOSTING_MONTH = 400;
const annualCloud = (users: number) => users * CLOUD_PER_USER_MONTH * 12;
const firstYearCustom = CUSTOM_DEVELOPMENT + CUSTOM_HOSTING_MONTH * 12;
const currency = (amount: number, language: BusinessSavingsLanguage) => new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-US', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(amount);

const translations = {
  ru: {
    title: 'Как это экономит деньги бизнеса', intro: 'Пример сравнения облачной подписки и собственной CRM для команды из 5, 7 или 10 пользователей. Это оценка затрат, а не обещание экономии.', users: 'Пользователей', annualCloud: 'Облако за год', customFirstYear: 'Своя CRM, первый год', difference: 'Разница за первый год',
    assumptions: 'Допущения', perUser: 'примерно / пользователь / месяц', development: 'разработка CRM, от', hosting: 'хостинг / месяц',
    team: 'Команда',
    noteLead: 'Важно:', note: 'это иллюстративный расчёт. Цены облачных провайдеров и объём услуг различаются; собственная разработка, хостинг и поддержка не взаимозаменяемы с каждой подпиской. Расчёт использует стартовую цену CRM 39 000 ₽ и не гарантирует конкретную экономию.',
  },
  en: {
    title: 'How this can affect business costs', intro: 'An example comparing a cloud subscription with a custom CRM for teams of 5, 7, or 10 users. It is an estimate of costs, not a promise of savings.', users: 'Users', annualCloud: 'Cloud, per year', customFirstYear: 'Custom CRM, first year', difference: 'First-year difference',
    assumptions: 'Assumptions', perUser: 'approx. / user / month', development: 'CRM development, from', hosting: 'hosting / month',
    team: 'Team',
    noteLead: 'Note:', note: 'this is an illustrative calculation. Cloud provider prices and scope vary; custom development, hosting, and support are not interchangeable with every subscription. It uses a starting CRM development price of RUB 39,000 and does not guarantee a specific saving.',
  },
} as const;

export default function BusinessSavings({ language = 'ru' }: { language?: BusinessSavingsLanguage }) {
  const t = translations[language];
  return <section className="business-savings" aria-labelledby="business-savings-title" data-testid="business-savings">
    <header className="bs-header"><h2 className="bs-title" id="business-savings-title">{t.title}</h2><p className="bs-intro">{t.intro}</p>
      <div className="bs-assumptions" aria-label={t.assumptions} data-testid="savings-assumptions"><span><strong>{currency(CLOUD_PER_USER_MONTH, language)}</strong>{t.perUser}</span><span><strong>{currency(CUSTOM_DEVELOPMENT, language)}+</strong>{t.development}</span><span><strong>{currency(CUSTOM_HOSTING_MONTH, language)}</strong>{t.hosting}</span></div>
    </header>
    <div className="bs-card-grid" role="list" aria-label={t.title} data-testid="savings-comparison">
      {TEAM_SIZES.map((users) => {
        const cloud = annualCloud(users);
        const custom = firstYearCustom;
        const diff = cloud - custom;
        return <article className="bs-card" role="listitem" key={users} aria-labelledby={`savings-card-title-${users}`} data-testid={`savings-row-${users}`}>
          <header className="bs-card-header"><p className="bs-card-kicker">{t.team}</p><h3 className="bs-team" id={`savings-card-title-${users}`}>{users} {t.users.toLocaleLowerCase(language === 'ru' ? 'ru-RU' : 'en-US')}</h3></header>
          <dl className="bs-metrics">
            <div className="bs-metric"><dt>{t.annualCloud}</dt><dd>{currency(cloud, language)}</dd></div>
            <div className="bs-metric"><dt>{t.customFirstYear}</dt><dd>{currency(custom, language)}</dd></div>
            <div className="bs-metric bs-difference"><dt>{t.difference}</dt><dd>{diff > 0 ? '+' : diff < 0 ? '−' : ''}{currency(Math.abs(diff), language)}</dd></div>
          </dl>
        </article>;
      })}
    </div>
    <p className="bs-footnote" data-testid="savings-disclaimer"><strong>{t.noteLead}</strong> {t.note}</p>
  </section>;
}
