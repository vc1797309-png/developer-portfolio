import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateProjectEstimate } from './project-cost-estimate.ts';

test('base tariffs match all five price cards and calculate a two-day launch window', () => {
  const projects = [
    ['landing', 9000, 3, 'after-acceptance'],
    ['company', 16000, 5, 'after-acceptance'],
    ['catalog', 24000, 9, 'after-acceptance'],
    ['portal', 30000, 14, 'staged'],
    ['crm', 38000, 12, 'staged'],
  ] as const;

  for (const [project, price, days, payment] of projects) {
    const estimate = calculateProjectEstimate({ project, modules: ['requests'], content: 'ready' });
    assert.equal(estimate.totalPrice, price);
    assert.equal(estimate.minDays, days);
    assert.equal(estimate.maxDays, days + 2);
    assert.equal(estimate.payment, payment);
  }
});

test('all selected features and content help produce an itemized exact total', () => {
  const estimate = calculateProjectEstimate({
    project: 'crm',
    modules: ['requests', 'calculator', 'maps', 'admin', 'seo', 'accounts'],
    content: 'help',
  });

  assert.equal(estimate.basePrice, 38000);
  assert.equal(estimate.totalPrice, 64000);
  assert.equal(estimate.baseDays, 12);
  assert.equal(estimate.minDays, 19);
  assert.equal(estimate.maxDays, 21);
  assert.equal(estimate.comparisonPrice, 179000);
  assert.equal(estimate.payment, 'staged');
  assert.deepEqual(estimate.items.map(({ price }) => price), [38000, 0, 3000, 1500, 4000, 2500, 12000, 3000]);
});

test('estimate threshold switches to contract installments only above 25,000 RUB', () => {
  const underThreshold = calculateProjectEstimate({
    project: 'company',
    modules: ['requests', 'maps', 'seo'],
    content: 'ready',
  });
  const atThreshold = calculateProjectEstimate({
    project: 'landing',
    modules: ['requests', 'accounts', 'admin'],
    content: 'ready',
  });
  const overThreshold = calculateProjectEstimate({
    project: 'company',
    modules: ['requests', 'accounts'],
    content: 'ready',
  });

  assert.equal(underThreshold.totalPrice, 20000);
  assert.equal(underThreshold.payment, 'after-acceptance');
  assert.equal(atThreshold.totalPrice, 25000);
  assert.equal(atThreshold.payment, 'after-acceptance');
  assert.equal(overThreshold.totalPrice, 28000);
  assert.equal(overThreshold.payment, 'staged');
});
