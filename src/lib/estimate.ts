export const siteTypes = [
  {
    id: 'businessCard',
    label: 'Сайт-визитка',
    price: 12000,
    kicker: '00 / СТАРТ',
    cardTitle: 'Сайт-визитка',
    includes: 'Одна страница, 3–4 секции: о бизнесе, услуги и прайс, контакты.',
    term: 'Срок: 3–4 дня',
    featured: false,
  },
  {
    id: 'landing',
    label: 'Лендинг / концепт-сайт',
    price: 25000,
    kicker: '01 / ЛЕНДИНГ',
    cardTitle: 'Лендинг или концепт-сайт',
    includes: 'Структура, дизайн, копирайтинг под нишу, адаптив, форма и мессенджеры.',
    term: 'Срок: 5–7 дней',
    featured: false,
  },
  {
    id: 'company',
    label: 'Сайт компании / услуг',
    price: 45000,
    kicker: '02 / БИЗНЕС',
    cardTitle: 'Многостраничный сайт компании или услуг',
    includes: '5–10 страниц, каталог услуг, тарифы, сценарии и FAQ.',
    term: 'Срок: зависит от объёма работ',
    featured: true,
  },
  {
    id: 'portal',
    label: 'Портал / база знаний / справочник',
    price: 65000,
    kicker: '03 / ПОРТАЛ',
    cardTitle: 'Портал / база знаний / справочник',
    includes: 'Разделы, маршрутизация по материалам, база знаний.',
    term: 'Срок зависит от объёма материалов',
    featured: false,
  },
] as const;

export type SiteTypeId = (typeof siteTypes)[number]['id'];

export const estimateOptions = [
  { id: 'domain', label: 'Перенос на ваш действующий домен и корпоративная почта', price: 3000 },
  { id: 'form', label: 'Расширенная форма с отправкой заявки на почту или в Telegram', price: 2000 },
  { id: 'analytics', label: 'Яндекс.Метрика', price: 2000 },
  { id: 'map', label: 'Интерактивная карта Яндекс / 2ГИС', price: 3000 },
  { id: 'theme', label: 'Переключатель светлой и тёмной темы', price: 3000 },
  { id: 'pwaPrint', label: 'PWA-режим и версия для печати / PDF', price: 6000 },
  { id: 'searchGlossary', label: 'Мгновенный поиск, фильтрация по тегам и словарь', price: 6000 },
  { id: 'quiz', label: 'Интерактивный квиз или тесты с подсчётом баллов', price: 6000 },
  { id: 'copywriting', label: 'Копирайтинг с нуля без шаблонов и «рыбы»', price: 8000 },
  { id: 'progress', label: 'Прогресс, чек-листы, уровни и экспорт JSON', price: 8000 },
  { id: 'bilingual', label: 'Русская и английская версии с SEO и hreflang', price: 10000 },
  { id: 'engineering', label: 'Инженерный или расчётный модуль', price: 8000 },
  { id: 'speed', label: 'Ускорение загрузки и оптимизация под Google PageSpeed (90+ баллов), WebP и локальные шрифты', price: 3000 },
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
