import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculateProjectEstimate,
  getProjectModuleEstimate,
  getProjectPaymentType,
  isProjectModuleIncluded,
  isProjectModuleNotApplicable,
  projectModuleIds,
  projectModules,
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
  assert.equal(estimate.totalPrice, 62500);
  assert.equal(estimate.baseDays, 10);
  assert.equal(estimate.minDays, 17);
  assert.equal(estimate.maxDays, 21);
  assert.equal(estimate.payment, 'staged');
  assert.deepEqual(estimate.items.map(({ id, price }) => [id, price]), [
    ['project', 39000],
    ['requests', 0],
    ['calculator', 4000],
    ['admin', 0],
    ['search', 0],
    ['documents', 7000],
    ['accounts', 9000],
    ['notifications', 0],
    ['content', 3500],
  ]);
});

test('the complete project compatibility matrix matches the requested tariff rules', () => {
  const cases = [
    ['requests', ['landing', 'company', 'catalog', 'crm', 'erp'], []],
    ['maps', ['landing', 'company', 'catalog'], ['crm']],
    ['calculator', ['erp'], []],
    ['cart', ['catalog', 'erp'], ['crm']],
    ['booking', [], []],
    ['admin', ['catalog', 'crm', 'erp'], []],
    ['seo', ['company', 'catalog'], ['crm', 'erp']],
    ['search', ['catalog', 'crm', 'erp'], ['landing']],
    ['documents', ['erp'], []],
    ['accounts', ['erp'], []],
    ['notifications', ['crm', 'erp'], []],
    ['pwa', [], []],
    ['launch', ['erp'], []],
    ['bilingual', [], []],
    ['crmIntegration', [], []],
    ['ymlFeed', ['catalog'], []],
    ['deliveryMap', [], []],
    ['onlinePayments', [], []],
    ['accountingSync', [], []],
  ] as const;

  assert.equal(projectModuleIds.length, 19);
  assert.deepEqual(
    [...new Set(projectModuleIds.map((moduleId) => projectModules[moduleId].category))].sort(),
    ['automation', 'conversion', 'infrastructure'],
  );
  for (const [moduleId, includedIn, notApplicableFor] of cases) {
    for (const project of ['landing', 'company', 'catalog', 'crm', 'erp'] as const) {
      assert.equal(isProjectModuleIncluded(project, moduleId), includedIn.includes(project), `${moduleId} included in ${project}`);
      assert.equal(isProjectModuleNotApplicable(project, moduleId), notApplicableFor.includes(project), `${moduleId} not applicable in ${project}`);
    }
  }
});

test('switching to a package that includes a selected module removes its charge', () => {
  const landing = calculateProjectEstimate({ project: 'landing', modules: ['admin'], content: 'ready' });
  const catalog = calculateProjectEstimate({ project: 'catalog', modules: ['admin'], content: 'ready' });
  const backToLanding = calculateProjectEstimate({ project: 'landing', modules: ['admin'], content: 'ready' });

  assert.equal(landing.totalPrice, 17000);
  assert.equal(catalog.totalPrice, 28000);
  assert.equal(catalog.items.find(({ id }) => id === 'admin')?.price, 0);
  assert.equal(backToLanding.totalPrice, 17000);
});

test('requests and maps follow their tariff rules, and included admin is not charged twice', () => {
  for (const project of ['catalog', 'crm', 'erp'] as const) {
    assert.equal(isProjectModuleIncluded(project, 'admin'), true);
    assert.deepEqual(getProjectModuleEstimate(project, 'admin'), { price: 0, days: 0 });
  }
  assert.equal(isProjectModuleIncluded('landing', 'admin'), false);
  assert.equal(isProjectModuleIncluded('company', 'admin'), false);
  assert.deepEqual(getProjectModuleEstimate('landing', 'admin'), { price: 5000, days: 1 });
  assert.deepEqual(getProjectModuleEstimate('erp', 'maps'), { price: 2000, days: 0 });
  assert.deepEqual(getProjectModuleEstimate('crm', 'maps'), { price: 0, days: 0 });

  const landing = calculateProjectEstimate({ project: 'landing', modules: [], content: 'ready' });
  assert.deepEqual(landing.items.map(({ id, price }) => [id, price]), [
    ['project', 12000],
    ['requests', 0],
    ['maps', 0],
    ['content', 0],
  ]);

  const erp = calculateProjectEstimate({ project: 'erp', modules: [], content: 'ready' });
  assert.equal(erp.items.some(({ id }) => id === 'calculator'), true);
  assert.equal(erp.items.some(({ id }) => id === 'cart'), true);
  assert.equal(erp.items.some(({ id }) => id === 'admin'), true);
  assert.equal(erp.items.some(({ id }) => id === 'documents'), true);
  assert.equal(erp.items.some(({ id }) => id === 'accounts'), true);
  assert.equal(erp.items.some(({ id }) => id === 'launch'), true);
  assert.equal(erp.items.some(({ id }) => id === 'maps'), false);

  const erpWithMap = calculateProjectEstimate({ project: 'erp', modules: ['maps'], content: 'ready' });
  assert.equal(erpWithMap.totalPrice, 67000);
  assert.equal(erpWithMap.minDays, 15);
});

test('content help and optional modules use the published prices and extra days', () => {
  assert.deepEqual(getProjectModuleEstimate('landing', 'calculator'), { price: 4000, days: 1 });
  assert.deepEqual(getProjectModuleEstimate('landing', 'seo'), { price: 3000, days: 1 });
  assert.deepEqual(getProjectModuleEstimate('landing', 'documents'), { price: 7000, days: 2 });
  assert.deepEqual(getProjectModuleEstimate('landing', 'accounts'), { price: 9000, days: 3 });
  assert.deepEqual(getProjectModuleEstimate('landing', 'cart'), { price: 5000, days: 1 });
  assert.deepEqual(getProjectModuleEstimate('landing', 'booking'), { price: 4500, days: 1 });
  assert.deepEqual(getProjectModuleEstimate('landing', 'notifications'), { price: 5000, days: 1 });
  assert.deepEqual(getProjectModuleEstimate('landing', 'pwa'), { price: 4500, days: 1 });
  assert.deepEqual(getProjectModuleEstimate('landing', 'launch'), { price: 2500, days: 1 });
  assert.deepEqual(getProjectModuleEstimate('landing', 'bilingual'), { price: 6000, days: 2 });

  const contentHelp = calculateProjectEstimate({ project: 'landing', modules: [], content: 'help' });
  assert.equal(contentHelp.totalPrice, 15500);
  assert.equal(contentHelp.minDays, 4);
  assert.equal(contentHelp.maxDays, 6);
});

test('Russian integrations use the specified prices, timelines, and catalog YML inclusion', () => {
  const options = [
    ['crmIntegration', 4000, 1],
    ['ymlFeed', 4500, 1],
    ['deliveryMap', 6000, 2],
    ['onlinePayments', 7000, 2],
    ['accountingSync', 15000, 3],
  ] as const;

  for (const [moduleId, price, days] of options) {
    assert.deepEqual(getProjectModuleEstimate('company', moduleId), { price, days });
  }
  assert.equal(getProjectModuleEstimate('catalog', 'ymlFeed').price, 0);

  const selected = calculateProjectEstimate({
    project: 'company',
    modules: options.map(([moduleId]) => moduleId),
    content: 'ready',
  });
  assert.equal(selected.totalPrice, 56500);
  assert.equal(selected.additionalDays, 9);
  assert.equal(selected.minDays, 14);
  assert.equal(selected.maxDays, 17);

  const catalog = calculateProjectEstimate({ project: 'catalog', modules: ['ymlFeed'], content: 'ready' });
  assert.equal(catalog.totalPrice, 28000);
  assert.equal(catalog.items.find(({ id }) => id === 'ymlFeed')?.price, 0);
});

test('no prepayment applies through RUB 25,000; higher totals use staged contract payments', () => {
  assert.equal(getProjectPaymentType(25000), 'after-acceptance');
  assert.equal(getProjectPaymentType(25001), 'staged');
});
