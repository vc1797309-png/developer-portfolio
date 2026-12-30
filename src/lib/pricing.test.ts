import assert from 'node:assert/strict';
import test from 'node:test';
import { paymentFaqAnswers, portfolioCopy } from './portfolio-copy.ts';
import { getSolutionFinderSelection } from './solution-finder.ts';

test('Russian pricing shows the five packages, prices, and timelines', () => {
  const plans = portfolioCopy.ru.pricing.plans;

  assert.equal(plans[0].subtitle, 'Для быстрого запуска рекламы в поиске и проверки спроса');
  assert.deepEqual(plans[0].features, [
    'Продуманная структура продающей страницы под ваши услуги.',
    'Адаптация под смартфоны и высокая скорость загрузки (Lighthouse 95+).',
    'Форма приёма заявок с уведомлениями в мессенджеры и на почту.',
    'Интерактивная карта проезда с меткой и построением маршрута.',
    'Базовая поисковая оптимизация, мета-теги и подключение аналитики.',
    'Перенос на ваш домен и передача всех исходников.',
  ]);
  assert.equal(plans[1].subtitle, 'Для полноценной упаковки бизнеса, услуг, прайса и портфолио');
  assert.deepEqual(plans[1].features, [
    'До 5 проработанных страниц: главная, услуги, прайс-лист, примеры работ и контакты.',
    'Удобная навигация, быстрая загрузка и адаптивная мобильная версия.',
    'Формы захвата обращений с антиспам-защитой и соглашением по 152-ФЗ.',
    'Интеграция карт, виджета мессенджеров и целей аналитики на кнопки.',
    'Региональная SEO-разметка под Омск или ваш город России.',
    'Настройка корпоративной почты на домене и передача репозитория с инструкцией.',
  ]);
  assert.equal(plans[2].subtitle, 'Для компаний с широким ассортиментом товаров, техники или услуг');
  assert.deepEqual(plans[2].features, [
    'Умный каталог с мгновенным поиском, фильтрами по параметрам и сортировкой.',
    'Детальные карточки позиций с характеристиками, фотогалереей и кнопкой заказа.',
    'Удобная корзина (список заказа) с пересчётом итоговой суммы и количества позиций.',
    'Мгновенная отправка сформированного заказа в бот мессенджера (Telegram / MAX) и на Email.',
    'Визуальная панель управления: меняйте цены, фото и наличие самостоятельно без кода.',
    'SEO-оптимизация категорий и автоматическая генерация карты сайта для поисковиков.',
    'Базовая защита от парсинга и передача полного комплекта исходников.',
  ]);
  assert.deepEqual(plans.map(({ title, price, term }) => ({ title, price, term })), [
    { title: 'Сайт-визитка / Лендинг', price: 'от 12 000 ₽', term: 'Срок: 3–5 рабочих дней' },
    { title: 'Сайт компании (3–5 страниц)', price: 'от 20 000 ₽', term: 'Срок: 5–8 рабочих дней' },
    { title: 'Многостраничный сайт / Каталог', price: 'от 28 000 ₽', term: 'Срок: 8–12 рабочих дней' },
    { title: 'Базовая CRM / Учёт заявок', price: 'от 39 000 ₽', term: 'Срок: 10–14 рабочих дней' },
    { title: 'Отраслевая B2B-система под ключ', price: 'от 65 000 ₽', term: 'Срок: 15–25 рабочих дней' },
  ]);
  assert.deepEqual(plans[3].features, [
    'Единая база клиентов с историей обращений, комментариями и карточками сделок.',
    'Настраиваемые этапы воронки продаж и контроль сроков выполнения задач.',
    'Разграничение прав доступа: отдельные экраны для руководителя и менеджеров.',
    'Мгновенные уведомления о новых заявках и смене статусов через Telegram-бота.',
    'Поиск, фильтры по менеджерам и выгрузка отчётов в удобном формате.',
    'Размещение на вашем сервере в РФ без ежемесячной платы за каждого сотрудника.',
  ]);
  assert.equal(plans[3].subtitle, 'Для отказа от хаоса в таблицах Excel и общих рабочих чатах');
  assert.deepEqual(plans[4].features, [
    'Инженерные калькуляторы смет, расчёт маршрутов или складской учёт остатков.',
    'Автозаполнение реквизитов юрлиц по ИНН и генерация счетов/договоров в PDF.',
    'Личные кабинеты для ваших клиентов или выездных специалистов (с мобильным доступом).',
    'Гибкая ролевая модель доступа (RBAC) и журнал действий всех сотрудников в системе.',
    'Интеграция с внешними сервисами по API и настройка регулярного резервного копирования.',
    'Обучение команды, документация по архитектуре и расширенная гарантийная поддержка.',
  ]);
  assert.equal(
    plans[4].subtitle,
    'Для производственных, сервисных и логистических компаний со сложными процессами',
  );
  assert.equal(portfolioCopy.en.pricing.plans[0].subtitle, 'For a quick search-ad launch and demand testing');
  assert.deepEqual(portfolioCopy.en.pricing.plans[0].features, [
    'A sales-page structure tailored to your services and offer.',
    'Mobile-ready layout and fast loading (Lighthouse 95+).',
    'Inquiry form with messenger and email notifications.',
    'Interactive directions map with a location pin and route.',
    'Basic SEO, meta tags, and analytics setup.',
    'Custom-domain setup and complete source handoff.',
  ]);
  assert.equal(
    portfolioCopy.en.pricing.plans[1].subtitle,
    'For a complete presentation of your business, services, pricing, and portfolio',
  );
  assert.deepEqual(portfolioCopy.en.pricing.plans[1].features, [
    'Up to five tailored pages: home, services, pricing, work examples, and contacts.',
    'Clear navigation, fast loading, and a responsive mobile layout.',
    'Lead forms with anti-spam protection and a 152-FZ consent notice.',
    'Maps, a messenger widget, and analytics goals on buttons.',
    'Regional SEO markup for Omsk or your city in Russia.',
    'Business email on your domain and repository handoff with instructions.',
  ]);
  assert.equal(
    portfolioCopy.en.pricing.plans[2].subtitle,
    'For businesses with a wide range of products, equipment, or services',
  );
  assert.deepEqual(portfolioCopy.en.pricing.plans[2].features, [
    'Smart catalog with instant search, attribute filters, and sorting.',
    'Detailed item pages with specifications, photo galleries, and an order button.',
    'Convenient cart (order list) with recalculated totals and item counts.',
    'Send the completed order instantly to a Telegram or MAX bot and by email.',
    'Visual admin panel to update prices, photos, and availability without code.',
    'Category SEO and automatic sitemap generation for search engines.',
    'Basic scraping protection and complete source handoff.',
  ]);
  assert.equal(
    portfolioCopy.en.pricing.plans[3].subtitle,
    'For replacing chaos across Excel sheets and shared work chats',
  );
  assert.deepEqual(portfolioCopy.en.pricing.plans[3].features, [
    'A shared customer database with inquiry history, comments, and deal records.',
    'Configurable sales pipeline stages and task deadline tracking.',
    'Role-based access with separate screens for managers and staff.',
    'Instant Telegram bot alerts for new inquiries and status changes.',
    'Search, manager filters, and reports in a convenient format.',
    'Hosted on your server in Russia, with no monthly per-employee fee.',
  ]);
  assert.deepEqual(portfolioCopy.en.pricing.groups, {
    websites: 'Websites for customer acquisition',
    systems: 'Automation systems and CRM',
  });
  assert.equal(
    portfolioCopy.en.pricing.plans[4].subtitle,
    'For manufacturing, service, and logistics companies with complex workflows',
  );
  assert.deepEqual(portfolioCopy.en.pricing.plans[4].features, [
    'Engineering quote calculators, route calculations, or stock control.',
    'Auto-fill company details by tax ID and generate PDF invoices or contracts.',
    'Client or field-specialist portals with mobile access.',
    'Flexible role-based access (RBAC) and a log of employee actions.',
    'External API integrations and scheduled backups.',
    'Team onboarding, architecture documentation, and extended warranty support.',
  ]);
  assert.deepEqual(portfolioCopy.ru.pricing.groups, {
    websites: 'Сайты для привлечения клиентов',
    systems: 'Системы автоматизации и CRM',
  });
  assert.equal(portfolioCopy.ru.pricing.configure, 'Настроить в калькуляторе');
  assert.equal(portfolioCopy.en.pricing.configure, 'Configure in calculator');
});

test('both languages use the compact calculator CTA instead of a static add-on list', () => {
  for (const language of ['ru', 'en'] as const) {
    const pricing = portfolioCopy[language].pricing;
    assert.equal(pricing.plans.length, 5);
    assert.ok(pricing.plans.every(({ title }) => !/портал|knowledge base/i.test(title)));
    assert.ok(pricing.extrasTitle.length > 20);
    assert.ok(pricing.extrasBody.length > 30);
    assert.ok(pricing.extrasAction.length > 5);
  }

  assert.equal(
    `${portfolioCopy.ru.pricing.extrasTitle} ${portfolioCopy.ru.pricing.extrasBody}`,
    'Нужны нестандартные модули (обмен с 1С, МойСклад, онлайн-оплата, парсинг прайсов)? Соберите точную конфигурацию в калькуляторе выше или опишите задачу при обращении.',
  );
  assert.equal(portfolioCopy.ru.pricing.extrasAction, 'Перейти к калькулятору');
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
    assert.deepEqual(copy.hero.crmRoleViews.owner.metrics.map(({ label }) => label), language === 'ru' ? ['Выручка', 'Точка окупаемости', 'Контроль кассы'] : ['Revenue', 'Break-even point', 'Cash control']);
    assert.equal(copy.hero.crmRoleViews.manager.columns.length, 4);
    assert.ok(copy.hero.crmRoleViews.manager.rows.some(({ district }) => district.length > 0));
    assert.ok(copy.hero.crmRoleViews.manager.rows.every(({ assignment }) => assignment.length > 0));
    assert.ok(copy.hero.crmRoleViews.owner.chartTitle.length > 0);
    assert.ok(copy.hero.crmRoleViews.owner.breakEvenLabel.length > 0);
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

test('the handoff preview contains an eight-point checklist and localized status stages', () => {
  for (const language of ['ru', 'en'] as const) {
    const copy = portfolioCopy[language];
    assert.equal(copy.handover.checklist.length, 8);
    assert.ok(copy.handover.readmeLines[0].startsWith('# '));
    assert.equal(copy.leadStatusTracker.stages.length, 3);
    assert.ok(copy.leadStatusTracker.open.length > 0);
  }
  assert.equal(portfolioCopy.en.handover.kicker, 'PROJECT HANDOFF');
  assert.equal(portfolioCopy.en.leadStatusTracker.kicker, 'REQUEST / STATUS');
  assert.deepEqual(portfolioCopy.ru.leadStatusTracker.stages, [
    'Заявка принята',
    'Идёт разбор инженером',
    'КП и прототип готовы',
  ]);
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
