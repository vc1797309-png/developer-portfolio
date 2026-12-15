import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateEstimate, estimateOptions, siteTypes } from './estimate.ts';
import { portfolioCopy } from './portfolio-copy.ts';

const expectedPlans = [
  { id: 'landing', label: 'Лендинг / концепт-сайт', price: 25000 },
  { id: 'company', label: 'Сайт компании / услуг', price: 45000 },
  { id: 'portal', label: 'Портал / база знаний / справочник', price: 65000 },
] as const;

const expectedOptions = [
  { id: 'domain', price: 3000 },
  { id: 'form', price: 2000 },
  { id: 'analytics', price: 2000 },
  { id: 'map', price: 3000 },
  { id: 'theme', price: 5000 },
  { id: 'pwaPrint', price: 6000 },
  { id: 'searchGlossary', price: 7000 },
  { id: 'quiz', price: 8000 },
  { id: 'copywriting', price: 8000 },
  { id: 'progress', price: 10000 },
  { id: 'bilingual', price: 10000 },
  { id: 'engineering', price: 12000 },
  { id: 'speed', price: 5000 },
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
  assert.match(portfolioCopy.ru.calculator.addOnLabels.speed, /Google PageSpeed \(90\+ баллов\)/);
  assert.match(portfolioCopy.en.calculator.addOnLabels.speed, /Google PageSpeed Insights 90\+ score/);
  assert.ok(portfolioCopy.ru.pricing.addOns.some((addOn) => addOn.includes('90+ баллов')));
  assert.ok(portfolioCopy.en.pricing.addOns.some((addOn) => addOn.includes('90+ score')));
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
    106000,
  );
  assert.equal(
    calculateEstimate('portal', estimateOptions.map((option) => option.id)),
    146000,
  );

  assert.equal(
    estimateOptions.find((option) => option.id === 'domain')?.label,
    'Перенос на ваш действующий домен и корпоративная почта',
  );
});

test('an unselected site type has no base price', () => {
  assert.equal(calculateEstimate(null, []), 0);
});
