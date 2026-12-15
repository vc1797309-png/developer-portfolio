import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateEstimate, estimateOptions, siteTypes } from './estimate.ts';

const expectedPlans = [
  { id: 'landing', label: 'Лендинг / визитка', price: 15000 },
  { id: 'catalog', label: 'Справочник / каталог', price: 25000 },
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
    22000,
  );

  assert.equal(
    estimateOptions.find((option) => option.id === 'domain')?.label,
    'Перенос на ваш действующий домен и корпоративная почта',
  );
});

test('an unselected site type has no base price', () => {
  assert.equal(calculateEstimate(null, []), 0);
});
