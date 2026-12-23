import assert from 'node:assert/strict';
import test from 'node:test';
import { paymentFaqAnswers, portfolioCopy } from './portfolio-copy.ts';

test('Russian pricing shows the five requested packages, prices, and timelines', () => {
  const plans = portfolioCopy.ru.pricing.plans;

  assert.deepEqual(plans.map(({ title, price, term }) => ({ title, price, term })), [
    { title: 'Сайт-визитка / Лендинг', price: 'от 9 000 ₽', term: 'Срок: 3–5 рабочих дней' },
    { title: 'Сайт компании (3–5 страниц)', price: 'от 16 000 ₽', term: 'Срок: 5–7 рабочих дней' },
    { title: 'Многостраничный сайт / Каталог', price: 'от 24 000 ₽', term: 'Срок: 9–11 рабочих дней' },
    { title: 'Портал / База знаний', price: 'от 30 000 ₽', term: 'Срок: 14–16 рабочих дней' },
    { title: 'B2B и CRM-системы', price: 'от 38 000 ₽', term: 'Срок: 12–14 рабочих дней' },
  ]);
  assert.deepEqual(plans[4].features, [
    'Личные кабинеты и роли сотрудников',
    'База данных, калькуляторы и генерация PDF',
    'Уведомления в Telegram и интеграция с картами',
    'Без ежемесячной платы за систему (сервер отдельно, исходники передаю)',
    'Оплата по договору: 30% после утверждения ТЗ и прототипа, 70% после сдачи',
  ]);
  assert.equal(portfolioCopy.ru.pricing.configure, 'Настроить в калькуляторе');
  assert.equal(portfolioCopy.en.pricing.configure, 'Configure in calculator');
});

test('both languages group optional features into the three requested categories', () => {
  for (const language of ['ru', 'en'] as const) {
    const pricing = portfolioCopy[language].pricing;
    assert.equal(pricing.plans.length, 5);
    assert.deepEqual(pricing.extras.map(({ title }) => title), language === 'ru'
      ? ['Маркетинг и локальное SEO', 'Конверсия и автоматизация', 'Инфраструктура и код']
      : ['Marketing & local SEO', 'Conversion & automation', 'Infrastructure & code']);
    const features = pricing.extras.flatMap(({ items }) => items);
    assert.equal(features.length, 12);
    assert.ok(features.every((feature) => !/₽|\bRUB\b|\$/.test(feature)));
    assert.ok(pricing.extrasNote.length > 30);
  }

  assert.deepEqual(portfolioCopy.ru.pricing.extras, [
    {
      title: 'Маркетинг и локальное SEO',
      items: [
        'Базовое и региональное SEO для поиска',
        'Подключение Яндекс.Метрики',
        'Карта Яндекс или 2ГИС с меткой и маршрутом',
        'Структура и тексты с нуля под ваш бизнес',
      ],
    },
    {
      title: 'Конверсия и автоматизация',
      items: [
        'Квиз или калькулятор для клиентов',
        'Отправка заявок с сайта в Telegram или на почту',
        'Мгновенный поиск, фильтры по тегам и словарь',
      ],
    },
    {
      title: 'Инфраструктура и код',
      items: [
        'Перенос на ваш домен и настройка корпоративной почты',
        'Установка сайта как мобильного приложения (PWA)',
        'Переключатель светлой и тёмной темы',
        'Ускорение загрузки действующего сайта',
        'Русская и английская версии сайта',
      ],
    },
  ]);
});

test('section numbers, technology groups, and compact Russian form placeholders stay consistent', () => {
  assert.equal(portfolioCopy.ru.concepts.kicker.split(' ')[0], '01');
  assert.equal(portfolioCopy.ru.process.kicker.split(' ')[0], '03');
  assert.equal(portfolioCopy.ru.pricing.kicker.split(' ')[0], '04');
  assert.equal(portfolioCopy.ru.benefits.kicker.split(' ')[0], '05');
  assert.equal(portfolioCopy.ru.projects.kicker.split(' ')[0], '06');
  assert.equal(portfolioCopy.ru.about.kicker.split(' ')[0], '07');
  assert.equal(portfolioCopy.ru.contact.kicker.split(' ')[0], '09');
  assert.equal(portfolioCopy.ru.hero.title, 'Сайт или CRM для бизнеса в Омске за 3–28 дней —');
  assert.equal(portfolioCopy.ru.hero.titleAccentLead + portfolioCopy.ru.hero.titleAccent, 'с прозрачной оплатой по договору');
  assert.equal(portfolioCopy.ru.hero.directNote, 'Общаетесь напрямую с разработчиком, без менеджеров и навязанных допуслуг');
  assert.deepEqual(portfolioCopy.ru.about.techGroups.map(({ label }) => label), [
    'Frontend',
    'Backend & DB',
    'Cloud & Ops',
  ]);
  assert.deepEqual(portfolioCopy.ru.about.techGroups[1].items, ['Python (FastAPI)', 'PHP 8.1', 'PostgreSQL', 'MySQL']);
  assert.deepEqual(portfolioCopy.ru.about.techGroups[2].items, ['Docker', 'S3', 'REST API', 'SEO']);
  assert.match(portfolioCopy.ru.about.localPresence, /Работаю в Омске/);
  assert.equal(portfolioCopy.ru.contact.form.namePlaceholder, 'Ваше имя');
  assert.equal(portfolioCopy.ru.contact.form.contactPlaceholder, '+7 999 123-45-67 или @username');
  assert.equal(portfolioCopy.ru.contact.form.preferredContactOptions.telegram, 'Telegram');
  assert.equal(portfolioCopy.ru.contact.form.responseNote, 'Заявка придёт напрямую в мой рабочий Telegram — отвечу в течение 2 часов.');
});

test('payment terms distinguish small websites from B2B/CRM in both languages', () => {
  assert.match(portfolioCopy.ru.pricing.guarantee, /до 25 000 ₽/);
  assert.match(portfolioCopy.en.pricing.guarantee, /up to RUB 25,000/);
  assert.match(portfolioCopy.ru.hero.trustBadges[0], /Сайты до 25 000 ₽.*CRM.*30\/70/);
  assert.match(portfolioCopy.en.hero.trustBadges[0], /Websites up to RUB 25,000.*CRM 30\/70/);
  assert.match(portfolioCopy.ru.benefits.items[3], /до 25 000 ₽.*30%.*70%/);
  assert.match(portfolioCopy.en.benefits.items[3], /RUB 25,000.*30%.*70%/);
  assert.match(portfolioCopy.ru.process.steps[3].text, /до 25 000 ₽.*30%.*70%/);
  assert.match(portfolioCopy.en.process.steps[3].text, /RUB 25,000.*30%.*70%/);
  assert.match(paymentFaqAnswers.ru, /до 25 000 ₽.*30%.*70%/);
  assert.match(paymentFaqAnswers.en, /RUB 25,000.*30%.*70%/);

  const paymentCopy = JSON.stringify([
    portfolioCopy.ru.pricing,
    portfolioCopy.en.pricing,
    portfolioCopy.ru.benefits,
    portfolioCopy.en.benefits,
    portfolioCopy.ru.process,
    portfolioCopy.en.process,
    paymentFaqAnswers,
  ]);
  assert.doesNotMatch(paymentCopy, /4–6 месяцев|pays back in 4–6 months/i);
});

test('the Siberian Master renovation project has Russian and English copy', () => {
  assert.equal(
    portfolioCopy.ru.concepts.items['siberian-master-55'].title,
    'Ремонт квартир «Сибирский Мастер 55»',
  );
  assert.match(
    portfolioCopy.ru.concepts.items['siberian-master-55'].description,
    /калькулятор сметы.*Омска.*поэтапная оплата/i,
  );
  assert.equal(
    portfolioCopy.en.concepts.items['siberian-master-55'].title,
    'Apartment Renovation “Siberian Master 55”',
  );
  assert.equal(portfolioCopy.ru.concepts.previewConcept, 'Посмотреть концепт');
  assert.equal(portfolioCopy.en.concepts.previewConcept, 'View concept');
});
