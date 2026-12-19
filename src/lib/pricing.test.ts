import assert from 'node:assert/strict';
import test from 'node:test';
import { paymentFaqAnswers, portfolioCopy } from './portfolio-copy.ts';

test('Russian pricing shows the four requested packages, prices, and timelines', () => {
  const plans = portfolioCopy.ru.pricing.plans;

  assert.deepEqual(plans.map(({ title, price, term }) => ({ title, price, term })), [
    { title: 'Сайт-визитка / Лендинг', price: 'от 8 000 ₽', term: 'Срок: 3–4 дня' },
    { title: 'Сайт компании (3–5 страниц)', price: 'от 15 000 ₽', term: 'Срок: 5–7 дней' },
    { title: 'Многостраничный сайт / Каталог', price: 'от 25 000 ₽', term: 'Срок: 10–14 дней' },
    { title: 'Портал / База знаний', price: 'от 30 000 ₽', term: 'Срок: от 14 дней' },
  ]);
});

test('both languages list eleven optional features without separate prices', () => {
  for (const language of ['ru', 'en'] as const) {
    const pricing = portfolioCopy[language].pricing;
    assert.equal(pricing.plans.length, 4);
    assert.equal(pricing.extras.length, 11);
    assert.ok(pricing.extras.every((feature) => !/₽|\bRUB\b|\$/.test(feature)));
    assert.ok(pricing.extrasNote.length > 30);
  }

  assert.deepEqual(portfolioCopy.ru.pricing.extras, [
    'Перенос на ваш действующий домен и настройка корпоративной почты',
    'Отправка заявок с сайта сразу в Telegram или на почту',
    'Подключение Яндекс.Метрики для отслеживания посетителей',
    'Интерактивная карта Яндекс или 2ГИС с меткой и маршрутом',
    'Переключатель светлой и тёмной темы',
    'Мгновенный поиск, фильтрация по тегам и словарь терминов',
    'Интерактивный квиз (опросник) или расчётный калькулятор для ваших клиентов',
    'Написание структуры и текстов с нуля под ваш бизнес',
    'Русская и английская версии сайта',
    'Ускорение загрузки действующего сайта',
    'Режим установки как мобильного приложения (PWA)',
  ]);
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
