import assert from 'node:assert/strict';
import test from 'node:test';
import { paymentFaqAnswers, portfolioCopy } from './portfolio-copy.ts';
import { getSolutionFinderSelection } from './solution-finder.ts';

test('Russian pricing shows the five packages, prices, and timelines', () => {
  const plans = portfolioCopy.ru.pricing.plans;

  assert.deepEqual(plans.map(({ title, price, term }) => ({ title, price, term })), [
    { title: 'Сайт-визитка / Лендинг', price: 'от 12 000 ₽', term: 'Срок: 3–5 рабочих дней' },
    { title: 'Сайт компании (3–5 страниц)', price: 'от 20 000 ₽', term: 'Срок: 5–8 рабочих дней' },
    { title: 'Многостраничный сайт / Каталог', price: 'от 28 000 ₽', term: 'Срок: 8–12 рабочих дней' },
    { title: 'Базовая CRM / Учёт заявок', price: 'от 39 000 ₽', term: 'Срок: 10–14 рабочих дней' },
    { title: 'Отраслевая B2B-система под ключ', price: 'от 65 000 ₽', term: 'Срок: 15–25 рабочих дней' },
  ]);
  assert.deepEqual(plans[3].features, [
    'База клиентов, статусы и роли сотрудников',
    'Telegram-бот и админ-панель',
    'Замена Excel без ежемесячной платы за пользователей',
  ]);
  assert.deepEqual(plans[4].features, [
    'Калькуляторы смет и складской учёт',
    'RBAC, PDF и счета по ИНН',
    'API-интеграции (DaData, Telegram) и кабинеты клиентов',
    'Окупается за 4–6 месяцев по сравнению с арендой облачных CRM на команду от 5 человек',
  ]);
  assert.equal(portfolioCopy.ru.pricing.configure, 'Настроить в калькуляторе');
  assert.equal(portfolioCopy.en.pricing.configure, 'Configure in calculator');
});

test('both languages group optional features into the three requested categories', () => {
  for (const language of ['ru', 'en'] as const) {
    const pricing = portfolioCopy[language].pricing;
    assert.equal(pricing.plans.length, 5);
    assert.ok(pricing.plans.every(({ title }) => !/портал|knowledge base/i.test(title)));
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
        'Приём заявок на Email и связь через MAX',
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
  assert.equal(
    portfolioCopy.ru.hero.title + ' ' + portfolioCopy.ru.hero.titleAccentLead + portfolioCopy.ru.hero.titleAccent,
    'Сайты и CRM для бизнеса в Омске и по всей России — с оплатой по договору',
  );
  assert.equal(portfolioCopy.ru.hero.eyebrow, 'Владислав Булов · Разработка сайтов и CRM · Омск и вся Россия');
  assert.equal(
    portfolioCopy.ru.seo.title,
    'Создание сайтов и CRM в Омске и по всей России — Владислав Булов | Разработка под ключ',
  );
  assert.match(portfolioCopy.ru.seo.description, /в Омске и по всей России за 3–25 дней/);
  assert.match(portfolioCopy.en.seo.title, /Omsk and Across Russia/);
  assert.match(portfolioCopy.ru.hero.description, /личные встречи в Омске.*удалённая работа по всей РФ/i);
  assert.ok(portfolioCopy.ru.hero.trustBadges.includes('Бесплатная консультация: лично в Омске или онлайн по всей России'));
  assert.ok(portfolioCopy.ru.concepts.note.includes('Отраслевые решения, созданные на базе задач бизнеса Омска — легко адаптирую под ваш город и регион РФ.'));
  assert.ok(portfolioCopy.ru.pricing.notes.some((note) => note.includes('личная встреча') && note.includes('онлайн-брифинг')));
  assert.equal(portfolioCopy.ru.footer.brand, 'Веб-разработчик · Омск и РФ');
  assert.equal(portfolioCopy.ru.hero.directNote, 'Общаетесь напрямую с разработчиком, без менеджеров и навязанных допуслуг');
  assert.deepEqual(portfolioCopy.ru.about.techGroups.map(({ label }) => label), [
    'Frontend',
    'Backend & DB',
    'Cloud & Ops',
  ]);
  assert.deepEqual(portfolioCopy.ru.about.techGroups[1].items, ['Python (FastAPI)', 'PHP 8.1', 'PostgreSQL', 'MySQL']);
  assert.deepEqual(portfolioCopy.ru.about.techGroups[2].items, ['Docker', 'S3', 'REST API', 'SEO']);
  assert.match(portfolioCopy.ru.about.localPresence, /Базируюсь в Омске/);
  assert.equal(portfolioCopy.ru.contact.form.namePlaceholder, 'Ваше имя');
  assert.equal(portfolioCopy.ru.contact.form.contactPlaceholder, 'Телефон, Email или @MAX');
  assert.equal(portfolioCopy.ru.contact.form.preferredContactOptions.max, 'MAX');
  assert.equal(portfolioCopy.ru.contact.form.preferredContactOptions.email, 'Email');
  assert.equal(portfolioCopy.ru.contact.form.responseNote, 'После отправки вы увидите номер обращения. Обычно отвечаю в течение 2 часов по выбранному способу связи.');
  const publicFormCopy = JSON.stringify([
    portfolioCopy.ru.contact.form,
    portfolioCopy.en.contact.form,
    portfolioCopy.ru.audit,
    portfolioCopy.en.audit,
    portfolioCopy.ru.contact.privacyPolicy,
    portfolioCopy.en.contact.privacyPolicy,
  ]);
  assert.doesNotMatch(publicFormCopy, /SMTP/i);
  assert.equal(portfolioCopy.ru.benefits.cards.length, 5);
  assert.equal(portfolioCopy.ru.benefits.summary, '5 готовых B2B-систем и CRM с живым демо.');
  assert.equal(portfolioCopy.ru.nav.crm, 'B2B и CRM');
  assert.equal(portfolioCopy.ru.nav.calculator, 'Калькулятор');
  assert.equal(portfolioCopy.ru.nav.projects, 'Примеры сайтов');
  assert.equal(portfolioCopy.ru.hero.calculateCta, 'Рассчитать стоимость за 30 сек');
});

test('payment terms use one 25,000 RUB threshold in both languages', () => {
  assert.match(portfolioCopy.ru.pricing.guarantee, /25 000 ₽.*30%.*70%/);
  assert.match(portfolioCopy.en.pricing.guarantee, /RUB 25,000.*30%.*70%/);
  assert.match(portfolioCopy.ru.hero.trustBadges[0], /До 25 000 ₽.*выше.*30\/70/);
  assert.match(portfolioCopy.en.hero.trustBadges[0], /Up to RUB 25,000.*above that.*30\/70/);
  assert.match(portfolioCopy.ru.process.steps[3].text, /до 25 000 ₽.*30%.*70%/);
  assert.match(portfolioCopy.en.process.steps[3].text, /RUB 25,000.*30%.*70%/);
  assert.match(paymentFaqAnswers.ru, /25 000 ₽.*30%.*70%/);
  assert.match(paymentFaqAnswers.en, /RUB 25,000.*30%.*70%/);
  assert.match(portfolioCopy.ru.benefits.cards[3].body, /по СБП.*официального чека самозанятого/);
  assert.match(portfolioCopy.ru.benefits.cards[1].body, /исходн.*код.*README.*инструкц/);
  assert.match(portfolioCopy.ru.benefits.cards[3].body, /14 дней/);

  const paymentCopy = JSON.stringify([
    portfolioCopy.ru.pricing,
    portfolioCopy.en.pricing,
    portfolioCopy.ru.benefits,
    portfolioCopy.en.benefits,
    portfolioCopy.ru.process,
    portfolioCopy.en.process,
    paymentFaqAnswers,
  ]);
  assert.match(paymentCopy, /4–6 месяцев/);
  assert.match(paymentCopy, /4–6 months/);
});

test('solution finder applies the chosen materials to the matching estimate without add-on modules', () => {
  assert.deepEqual(getSolutionFinderSelection('leads', 'ready'), { project: 'landing', content: 'ready' });
  assert.deepEqual(getSolutionFinderSelection('company', 'help'), { project: 'company', content: 'help' });
  assert.deepEqual(getSolutionFinderSelection('excel', 'ready'), { project: 'crm', content: 'ready' });
});

test('role previews and four process deliverables stay localized and evidence-based', () => {
  for (const language of ['ru', 'en'] as const) {
    const copy = portfolioCopy[language];
    assert.deepEqual(Object.keys(copy.hero.crmRoleViews), ['owner', 'manager', 'customer']);
    assert.deepEqual(copy.hero.crmRoleViews.owner.metrics.map(({ label }) => label), language === 'ru' ? ['Выручка', 'Касса'] : ['Revenue', 'Cash desk']);
    assert.equal(copy.hero.crmRoleViews.manager.columns.length, 3);
    assert.ok(copy.hero.crmRoleViews.manager.rows.some(({ district }) => district.length > 0));
    assert.ok(copy.hero.crmRoleViews.customer.offers.length >= 3);
    assert.equal(copy.process.steps.length, 4);
    assert.ok(copy.process.steps.every(({ artifact }) => artifact.startsWith(language === 'ru' ? 'Результат этапа ·' : 'Stage result ·')));
    assert.match(copy.process.steps[2].artifact, language === 'en' ? /mobile.*desktop/i : /мобильн.*десктопн/i);
    assert.match(JSON.stringify(copy.benefits.cards), /14 days|14 дней/);
    assert.match(JSON.stringify(copy.benefits.cards), /Lighthouse\s*95\+/i);
    assert.match(JSON.stringify(copy.benefits.cards), /152-ФЗ|152-FZ/i);
    assert.match(JSON.stringify(copy.benefits.cards), /российских серверах|servers in Russia/i);
    assert.match(copy.process.steps[3].artifact, /GitHub/i);
    assert.equal(copy.benefits.cards.length, 5);
    assert.equal(copy.audit.methodOptions.max, 'MAX');
    assert.equal(copy.audit.methodOptions.email, 'Email');
    assert.ok(copy.audit.consent.length > 10);
  }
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
