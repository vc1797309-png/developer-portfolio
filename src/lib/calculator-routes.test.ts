import assert from 'node:assert/strict';
import test from 'node:test';
import { getCalculatorRoute, localizedCalculatorPath, resolveCalculatorHref } from './calculator-routes.ts';

test('calculator catalog routes resolve with their locale', () => {
  assert.deepEqual(getCalculatorRoute('/developer-portfolio/calculators/'), {
    language: 'ru',
    routePath: '/calculators/',
    slug: undefined,
  });
  assert.deepEqual(getCalculatorRoute('/developer-portfolio/en/calculators/'), {
    language: 'en',
    routePath: '/en/calculators/',
    slug: undefined,
  });
});

test('supported calculator slugs retain the locale and slug', () => {
  assert.deepEqual(getCalculatorRoute('/en/calculators/remont-kvartir/'), {
    language: 'en',
    routePath: '/en/calculators/remont-kvartir/',
    slug: 'remont-kvartir',
  });
  assert.deepEqual(getCalculatorRoute('/calculators/auto-detailing'), {
    language: 'ru',
    routePath: '/calculators/auto-detailing/',
    slug: 'auto-detailing',
  });
  for (const slug of ['spectehnika-omsk', 'mebel-zakaz', 'zabory-vorota', 'cleaning-omsk']) {
    assert.deepEqual(getCalculatorRoute(`/developer-portfolio/calculators/${slug}/`), {
      language: 'ru',
      routePath: `/calculators/${slug}/`,
      slug,
    });
    assert.deepEqual(getCalculatorRoute(`/en/calculators/${slug}/`), {
      language: 'en',
      routePath: `/en/calculators/${slug}/`,
      slug,
    });
  }
});

test('language switching preserves catalog and calculator paths', () => {
  assert.equal(localizedCalculatorPath('en', '/calculators/auto-detailing/'), 'en/calculators/auto-detailing/');
  assert.equal(localizedCalculatorPath('ru', '/en/calculators/remont-kvartir/'), 'calculators/remont-kvartir/');
});

test('calculator links return to the portfolio root from nested static routes', () => {
  assert.equal(resolveCalculatorHref('/', '/calculators/', './'), '../');
  assert.equal(resolveCalculatorHref('/?test=1#contact', '/en/calculators/cleaning-omsk/', './'), '../../../?test=1#contact');
  assert.equal(resolveCalculatorHref('/calculators/remont-kvartir/?mode=admin', '/calculators/', './'), '../calculators/remont-kvartir/?mode=admin');
  assert.equal(resolveCalculatorHref('/calculators/', '/calculators/', '/developer-portfolio/'), '/developer-portfolio/calculators/');
});
