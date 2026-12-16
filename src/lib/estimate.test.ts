import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateEstimate, estimateOptions, siteTypes } from './estimate.ts';
import { portfolioCopy } from './portfolio-copy.ts';

const expectedPlans = [
  { id: 'businessCard', label: 'Сайт-визитка', price: 12000 },
  { id: 'landing', label: 'Лендинг / концепт', price: 25000 },
  { id: 'company', label: 'Сайт компании', price: 45000 },
  { id: 'portal', label: 'Портал / справочник', price: 65000 },
] as const;

const expectedOptions = [
  { id: 'domain', price: 3000 },
  { id: 'form', price: 2000 },
  { id: 'analytics', price: 2000 },
  { id: 'map', price: 3000 },
  { id: 'theme', price: 3000 },
  { id: 'pwaPrint', price: 6000 },
  { id: 'searchGlossary', price: 6000 },
  { id: 'quiz', price: 6000 },
  { id: 'copywriting', price: 8000 },
  { id: 'progress', price: 8000 },
  { id: 'bilingual', price: 10000 },
  { id: 'engineering', price: 8000 },
  { id: 'speed', price: 3000 },
] as const;

test('each price card maps to the same calculator type and base price', () => {
  assert.deepEqual(
    siteTypes.map(({ id, label, price }) => ({ id, label, price })),
    expectedPlans,
  );
  for (const plan of siteTypes) {
    assert.equal(calculateEstimate(plan.id, []), plan.price, `${plan.label} base price`);
  }
});

test('calculator exposes the existing and requested add-ons at their listed prices', () => {
  assert.deepEqual(
    estimateOptions.map(({ id, price }) => ({ id, price })),
    expectedOptions,
  );
});

test('Russian and English copies include every plan and add-on', () => {
  const planIds = siteTypes.map((plan) => plan.id).sort();
  const optionIds = estimateOptions.map((option) => option.id).sort();

  for (const language of ['ru', 'en'] as const) {
    assert.deepEqual(Object.keys(portfolioCopy[language].calculator.plans).sort(), planIds);
    assert.deepEqual(Object.keys(portfolioCopy[language].calculator.addOnLabels).sort(), optionIds);
    assert.equal(portfolioCopy[language].pricing.addOns.length, 10);
  }
  assert.equal(portfolioCopy.ru.calculator.plans.businessCard.kicker, '00 / СТАРТ');
  assert.equal(portfolioCopy.ru.calculator.plans.businessCard.term, 'Срок: 3–4 дня');
  assert.equal(portfolioCopy.en.calculator.plans.businessCard.term, 'Typical timing: 3–4 days');
  assert.deepEqual(
    siteTypes.map(({ id }) => portfolioCopy.ru.calculator.plans[id].label),
    ['Сайт-визитка', 'Лендинг / концепт', 'Сайт компании', 'Портал / справочник'],
  );
  assert.deepEqual(
    siteTypes.map(({ id }) => portfolioCopy.en.calculator.plans[id].label),
    ['Business card website', 'Landing / concept', 'Company website', 'Portal / guide'],
  );
  assert.equal(
    portfolioCopy.ru.calculator.disclaimer,
    'Адаптация под телефон уже в цене. Это ориентир — точную стоимость назову после короткого обсуждения, бесплатно.',
  );
  assert.equal(
    portfolioCopy.ru.benefits.items[1],
    'Ваш клиент найдёт нужное и напишет вам — проверил перед сдачей на телефоне и на компьютере',
  );
  assert.equal(
    portfolioCopy.ru.benefits.items[5],
    'Российский хостинг (например, Beget) и домен .ru — на ваше имя, без подписки на конструктор. Хостинг и домен оплачиваются напрямую провайдерам.',
  );
  assert.equal(
    portfolioCopy.en.benefits.items[1],
    'Your customer will find what they need and contact you — checked on a phone and computer before handoff',
  );
  assert.equal(
    portfolioCopy.ru.calculator.addOnLabels.speed,
    'Ускорение и PageSpeed 90+ — для действующих сайтов (в новых скорость уже в цене пакета)',
  );
  assert.match(portfolioCopy.ru.calculator.addOnLabels.speed, /для действующих сайтов/);
  assert.match(portfolioCopy.en.calculator.addOnLabels.speed, /existing websites/);
  assert.ok(portfolioCopy.ru.pricing.addOns.some((addOn) => addOn.includes('90+ баллов')));
  assert.ok(portfolioCopy.en.pricing.addOns.some((addOn) => addOn.includes('Google PageSpeed Insights 90+ score')));
  const changedPricingLines = {
    ru: [
      'Переключатель светлой / тёмной темы — 3 000 ₽',
      'Мгновенный поиск, теги и словарь терминов — 6 000 ₽',
      'Квиз или тесты с подсчётом баллов — 6 000 ₽',
      'Прогресс, чек-листы, уровни и экспорт JSON — 8 000 ₽',
      'Инженерный или расчётный модуль — 8 000 ₽',
      'Ускорение загрузки и оптимизация под Google PageSpeed (90+ баллов), WebP и локальные шрифты — 3 000 ₽; для действующих сайтов — в новых скорость уже в цене пакета',
    ],
    en: [
      'Light / dark theme switcher — RUB 3,000',
      'Instant search, tags, and glossary — RUB 6,000',
      'Quiz or tests with scoring — RUB 6,000',
      'Progress, checklists, levels, and JSON export — RUB 8,000',
      'Engineering or calculation module — RUB 8,000',
      'Speed & Core Web Vitals Optimization (Google PageSpeed Insights 90+ score, WebP images, local fonts) — RUB 3,000; for existing websites — new builds already include speed in the package',
    ],
  } as const;
  for (const language of ['ru', 'en'] as const) {
    for (const line of changedPricingLines[language]) {
      assert.ok(
        portfolioCopy[language].pricing.addOns.includes(line),
        `${language} pricing includes "${line}"`,
      );
    }
  }
});

test('selected add-ons increase the estimate by their displayed prices', () => {
  for (const plan of siteTypes) {
    for (const option of estimateOptions) {
      assert.equal(
        calculateEstimate(plan.id, [option.id]),
        plan.price + option.price,
        `${plan.label} + ${option.label}`,
      );
    }
  }

  assert.equal(
    calculateEstimate('landing', ['domain', 'form', 'analytics']),
    32000,
  );

  assert.equal(
    calculateEstimate('landing', estimateOptions.map((option) => option.id)),
    93000,
  );
  assert.equal(
    calculateEstimate('portal', estimateOptions.map((option) => option.id)),
    133000,
  );
  assert.equal(
    calculateEstimate('businessCard', estimateOptions.map((option) => option.id)),
    80000,
  );
  const allOptionIds = estimateOptions.map((option) => option.id);
  for (const plan of siteTypes) {
    assert.equal(
      calculateEstimate(plan.id, allOptionIds),
      plan.price + estimateOptions.reduce((sum, option) => sum + option.price, 0),
      `${plan.label} with every add-on`,
    );
  }

  assert.equal(
    estimateOptions.find((option) => option.id === 'domain')?.label,
    'Перенос на ваш действующий домен и корпоративная почта',
  );
});

test('an unselected site type has no base price', () => {
  assert.equal(calculateEstimate(null, []), 0);
});
