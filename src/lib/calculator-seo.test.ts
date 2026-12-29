import assert from 'node:assert/strict';
import test from 'node:test';
import { calculatorSlugs } from './calculator-routes.ts';
import { getCalculatorSeo } from './calculator-seo.ts';

test('every calculator has localized, distinct search metadata', () => {
  for (const language of ['ru', 'en'] as const) {
    const pages = [
      getCalculatorSeo(language),
      ...calculatorSlugs.map((slug) => getCalculatorSeo(language, slug)),
    ];
    const titles = pages.map((page) => page.title);
    assert.equal(new Set(titles).size, pages.length);
    for (const page of pages) {
      assert.ok(page.title.length >= 40, `${language} title is too short: ${page.title}`);
      assert.ok(page.description.length >= 100, `${language} description is too short: ${page.description}`);
      assert.ok(page.description.length <= 180, `${language} description is too long: ${page.description.length}`);
    }
  }
});

test('equipment and cleaning calculators use city-neutral names in both languages', () => {
  for (const slug of ['spectehnika-omsk', 'cleaning-omsk'] as const) {
    const russian = getCalculatorSeo('ru', slug);
    const english = getCalculatorSeo('en', slug);
    assert.doesNotMatch(russian.title, /Омск/i);
    assert.doesNotMatch(english.title, /Omsk/i);
    assert.match(russian.description, /город|зон/i);
    assert.match(english.description, /city|zone/i);
  }
});
