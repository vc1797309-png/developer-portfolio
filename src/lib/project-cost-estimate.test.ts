import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculateProjectEstimate,
  getProjectModuleEstimate,
  getProjectPaymentType,
  isProjectModuleIncluded,
} from './project-cost-estimate.ts';

test('the five base estimates use the prices and timelines published on the pricing cards', () => {
  const projects = [
    ['landing', 12000, 3, 5, 'after-acceptance'],
    ['company', 20000, 5, 8, 'after-acceptance'],
    ['catalog', 28000, 8, 12, 'staged'],
    ['crm', 39000, 10, 14, 'staged'],
    ['erp', 65000, 15, 25, 'staged'],
  ] as const;

  for (const [project, price, minDays, maxDays, payment] of projects) {
    const estimate = calculateProjectEstimate({ project, modules: [], content: 'ready' });
    assert.equal(estimate.totalPrice, price);
    assert.equal(estimate.minDays, minDays);
    assert.equal(estimate.maxDays, maxDays);
    assert.equal(estimate.payment, payment);
  }
});

test('selected modules and content assistance produce an itemized total and timeline', () => {
  const estimate = calculateProjectEstimate({
    project: 'crm',
    modules: ['calculator', 'admin', 'seo', 'documents', 'accounts'],
    content: 'help',
  });

  assert.equal(estimate.basePrice, 39000);
  assert.equal(estimate.totalPrice, 65500);
  assert.equal(estimate.baseDays, 10);
  assert.equal(estimate.minDays, 18);
  assert.equal(estimate.maxDays, 22);
  assert.equal(estimate.payment, 'staged');
  assert.deepEqual(estimate.items.map(({ price }) => price), [39000, 0, 0, 4000, 0, 3000, 7000, 9000, 3500]);
});

test('requests and maps are included, and admin is included for catalogs and systems', () => {
  for (const project of ['catalog', 'crm', 'erp'] as const) {
    assert.equal(isProjectModuleIncluded(project, 'admin'), true);
    assert.deepEqual(getProjectModuleEstimate(project, 'admin'), { price: 0, days: 0 });
  }
  assert.equal(isProjectModuleIncluded('landing', 'admin'), false);
  assert.equal(isProjectModuleIncluded('company', 'admin'), false);
  assert.deepEqual(getProjectModuleEstimate('landing', 'admin'), { price: 5000, days: 1 });

  const landing = calculateProjectEstimate({ project: 'landing', modules: [], content: 'ready' });
  assert.deepEqual(landing.items.map(({ id, price }) => [id, price]), [
    ['project', 12000],
    ['requests', 0],
    ['maps', 0],
    ['content', 0],
  ]);
});

test('content help and optional modules use the published prices and extra days', () => {
  assert.deepEqual(getProjectModuleEstimate('landing', 'calculator'), { price: 4000, days: 1 });
  assert.deepEqual(getProjectModuleEstimate('landing', 'seo'), { price: 3000, days: 1 });
  assert.deepEqual(getProjectModuleEstimate('landing', 'documents'), { price: 7000, days: 2 });
  assert.deepEqual(getProjectModuleEstimate('landing', 'accounts'), { price: 9000, days: 3 });

  const contentHelp = calculateProjectEstimate({ project: 'landing', modules: [], content: 'help' });
  assert.equal(contentHelp.totalPrice, 15500);
  assert.equal(contentHelp.minDays, 4);
  assert.equal(contentHelp.maxDays, 6);
});

test('no prepayment applies through RUB 25,000; higher totals use staged contract payments', () => {
  assert.equal(getProjectPaymentType(25000), 'after-acceptance');
  assert.equal(getProjectPaymentType(25001), 'staged');
});
