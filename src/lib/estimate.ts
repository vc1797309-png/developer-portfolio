export const siteTypes = [
  {
    id: 'landing',
    label: 'Лендинг / визитка',
    price: 15000,
    kicker: '01 / СТАРТ',
    cardTitle: 'Сайт-визитка / лендинг',
    includes: '1–3 экрана, адаптив, форма заявки, домен + хостинг на 1 год, SSL, инструкция.',
    term: 'Срок: 5–7 дней',
    featured: false,
  },
  {
    id: 'catalog',
    label: 'Справочник / каталог',
    price: 25000,
    kicker: '02 / КАТАЛОГ',
    cardTitle: 'Справочник / каталог',
    includes: 'навигация, поиск/фильтры, адаптив, домен + хостинг на 1 год, SSL, инструкция.',
    term: 'Срок: 10–14 дней',
    featured: true,
  },
  {
    id: 'update',
    label: 'Доработка существующего',
    price: 5000,
    kicker: '03 / ДОРАБОТКА',
    cardTitle: 'Доработка существующего сайта',
    includes: 'правки вёрстки, адаптив, исправление ошибок, консультация.',
    term: 'Срок — по задаче',
    featured: false,
  },
] as const;

export type SiteTypeId = (typeof siteTypes)[number]['id'];

export const estimateOptions = [
  { id: 'domain', label: 'Настройка домена + хостинга + SSL', price: 3000 },
  { id: 'form', label: 'Форма заявки на почту или в Telegram', price: 2000 },
  { id: 'analytics', label: 'Яндекс.Метрика', price: 2000 },
] as const;

export type EstimateOptionId = (typeof estimateOptions)[number]['id'];

export function calculateEstimate(
  siteTypeId: SiteTypeId | null,
  selectedOptionIds: readonly EstimateOptionId[],
) {
  const basePrice = siteTypes.find((item) => item.id === siteTypeId)?.price ?? 0;
  const optionsPrice = estimateOptions
    .filter((item) => selectedOptionIds.includes(item.id))
    .reduce((sum, item) => sum + item.price, 0);

  return basePrice + optionsPrice;
}
