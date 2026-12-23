import assert from 'node:assert/strict';
import test from 'node:test';
import { paymentFaqAnswers, portfolioCopy } from './portfolio-copy.ts';

test('Russian pricing shows the five requested packages, prices, and timelines', () => {
  const plans = portfolioCopy.ru.pricing.plans;

  assert.deepEqual(plans.map(({ title, price, term }) => ({ title, price, term })), [
    { title: 'Сайт-визитка / Лендинг', price: 'от 8 000 ₽', term: 'Срок: 3–4 дня' },
    { title: 'Сайт компании (3–5 страниц)', price: 'от 15 000 ₽', term: 'Срок: 5–7 дней' },
    { title: 'Многостраничный сайт / Каталог', price: 'от 25 000 ₽', term: 'Срок: 10–14 дней' },
    { title: 'Портал / База знаний', price: 'от 30 000 ₽', term: 'Срок: от 14 дней' },
    { title: 'B2B и CRM-системы', price: 'от 35 000 ₽', term: 'Срок: от 7 до 14 дней' },
  ]);
  assert.deepEqual(plans[4].features, [
    'Личные кабинеты и роли сотрудников',
    'База данных, калькуляторы и генерация PDF',
    'Уведомления в Telegram и интеграция с картами',
    'Без ежемесячной платы за систему (сервер отдельно, исходники передаю)',
    'Окупается за 4–6 месяцев по сравнению с арендой облачных CRM на команду от 5 человек',
  ]);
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
  assert.equal(portfolioCopy.ru.hero.title, 'Сайт или CRM для бизнеса в Омске за 3–14 дней —');
  assert.equal(portfolioCopy.ru.hero.titleAccentLead + portfolioCopy.ru.hero.titleAccent, 'с оплатой только после запуска');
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
  assert.equal(portfolioCopy.ru.contact.form.emailPlaceholder, 'mail@company.ru');
  assert.equal(portfolioCopy.ru.contact.form.responseNote, 'Опишите задачу в двух словах — изучу нишу и пришлю варианты решения с расчётом сроков и стоимости в течение дня.');
});

test('the no-prepayment terms match across pricing, benefits, workflow, and FAQ', () => {
  assert.match(portfolioCopy.ru.pricing.guarantee, /^Работаю без предоплаты\./);
  assert.match(portfolioCopy.en.pricing.guarantee, /^No upfront payment\./);
  assert.ok(portfolioCopy.ru.hero.trustBadges.includes('Без предоплаты — оплата по факту'));
  assert.ok(portfolioCopy.en.hero.trustBadges.includes('No upfront payment — pay after acceptance'));
  assert.ok(portfolioCopy.ru.benefits.items.some((item) => item.startsWith('Работаю без предоплаты.')));
  assert.ok(portfolioCopy.en.benefits.items.some((item) => item.startsWith('No upfront payment.')));
  assert.match(portfolioCopy.ru.process.steps[3].text, /Оплата — после приёмки/);
  assert.match(portfolioCopy.en.process.steps[3].text, /no upfront payment/i);
  assert.equal(paymentFaqAnswers.ru, 'Без предоплаты. Сначала я собираю сайт и показываю вам рабочую версию по тестовой ссылке. Когда вы всё проверите и примете работу — оплачиваете полную стоимость. Выдаю чек самозанятого, после чего переношу сайт на ваш хостинг и передаю все исходники.');
  assert.equal(paymentFaqAnswers.en, 'There is no upfront payment. I first build the site and show you a working version through a test link. After you check and accept it, you pay the full amount. I issue a self-employed receipt, then move the site to your hosting and hand over all source files.');

  const paymentCopy = JSON.stringify([
    portfolioCopy.ru.pricing,
    portfolioCopy.en.pricing,
    portfolioCopy.ru.benefits,
    portfolioCopy.en.benefits,
    portfolioCopy.ru.process,
    portfolioCopy.en.process,
    paymentFaqAnswers,
  ]);
  assert.doesNotMatch(paymentCopy, /50\s*%|50\s*\/\s*50|оплата по этапам|payment is split into stages/i);
});

test('the Siberian Master renovation concept has Russian and English copy and a preview action', () => {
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
