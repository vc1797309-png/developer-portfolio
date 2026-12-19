import assert from 'node:assert/strict';
import test from 'node:test';
import {
  filterPortfolioItems,
  getPortfolioCategories,
  type PortfolioItem,
} from './portfolio-catalog.ts';

function makeItem(
  id: string,
  type: PortfolioItem['type'],
  categoryId: PortfolioItem['categoryId'],
  order: number,
  featured = false,
): PortfolioItem {
  return {
    id,
    type,
    categoryId,
    title: id,
    summary: `${id} summary`,
    stack: [],
    cover: `/images/${id}.webp`,
    coverAlt: `${id} cover`,
    coverWidth: 1200,
    coverHeight: 750,
    gallery: [],
    featured,
    order,
  };
}

const items = [
  makeItem('case-02', 'case', 'knowledge', 2, true),
  makeItem('case-01', 'case', 'knowledge', 1),
  makeItem('case-03', 'case', 'knowledge', 3),
  makeItem('case-04', 'case', 'knowledge', 4),
  makeItem('case-05', 'case', 'knowledge', 5),
  makeItem('concept-salon', 'concept', 'services', 6),
  makeItem('concept-auto', 'concept', 'services', 7),
  makeItem('concept-coffee', 'concept', 'food', 8),
  makeItem('concept-barber', 'concept', 'services', 9),
  makeItem('concept-woodshop', 'concept', 'catalogs', 10),
  makeItem('concept-studio', 'concept', 'services', 11),
  makeItem('concept-bakery', 'concept', 'food', 12),
  makeItem('concept-bike', 'concept', 'catalogs', 13),
];

test('sample catalog has distinct IDs across five cases and eight concepts', () => {
  assert.equal(items.length, 13);
  assert.equal(new Set(items.map((item) => item.id)).size, 13);
  assert.equal(items.filter((item) => item.type === 'case').length, 5);
  assert.equal(items.filter((item) => item.type === 'concept').length, 8);
});

test('filters by work type and category together', () => {
  assert.deepEqual(
    filterPortfolioItems(items, { type: 'concept', category: 'food' }).map((item) => item.id),
    ['concept-coffee', 'concept-bakery'],
  );
  assert.deepEqual(
    filterPortfolioItems(items, { type: 'case', category: 'services' }),
    [],
  );
});

test('sorts featured work first and keeps the source catalog unchanged', () => {
  const originalOrder = items.map((item) => item.id);
  const sorted = filterPortfolioItems(items, { type: 'all', category: 'all' });

  assert.equal(sorted[0].id, 'case-02');
  assert.deepEqual(
    sorted.map((item) => item.id),
    ['case-02', 'case-01', 'case-03', 'case-04', 'case-05', ...items.slice(5).map((item) => item.id)],
  );
  assert.deepEqual(items.map((item) => item.id), originalOrder);
});

test('lists only available categories in a stable order', () => {
  assert.deepEqual(getPortfolioCategories(items, 'concept'), ['services', 'food', 'catalogs']);
  assert.deepEqual(getPortfolioCategories(items, 'case'), ['knowledge']);
});
