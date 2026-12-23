import assert from 'node:assert/strict';
import test from 'node:test';
import {
  additionalCalculatorBasePrices,
  calculateAdditionalCalculatorEstimate,
  createDefaultAdditionalCalculatorValue,
  getAdditionalRateOptions,
} from './calculator-additional-estimates.ts';

test('heavy equipment receives the configured discount from the third shift', () => {
  const oneShift = createDefaultAdditionalCalculatorValue('spectehnika-omsk');
  const threeShifts = { ...oneShift, quantity: 3 } as const;
  const regular = calculateAdditionalCalculatorEstimate(oneShift, additionalCalculatorBasePrices, 'ru');
  const discounted = calculateAdditionalCalculatorEstimate(threeShifts, additionalCalculatorBasePrices, 'ru');

  assert.equal(discounted.works, Math.round(regular.works * 3 * 0.9));
  assert.equal(discounted.details.some((line) => line.includes('Скидка')), true);
});

test('outside-city heavy equipment adds dispatch and round-trip distance', () => {
  const defaults = createDefaultAdditionalCalculatorValue('spectehnika-omsk');
  const outside = { ...defaults, locationMode: 'outside' as const, distanceKm: 20 };
  const estimate = calculateAdditionalCalculatorEstimate(outside, additionalCalculatorBasePrices, 'ru');

  assert.equal(estimate.materials, 3500 + 20 * 85 * 2);
});

test('furniture layout and hardware choices change the estimate', () => {
  const defaults = createDefaultAdditionalCalculatorValue('mebel-zakaz');
  const blum = { ...defaults, layout: 'uShape' as const, hardware: 'blum' as const };
  const basic = calculateAdditionalCalculatorEstimate(defaults, additionalCalculatorBasePrices, 'ru');
  const premium = calculateAdditionalCalculatorEstimate(blum, additionalCalculatorBasePrices, 'ru');

  assert.ok(premium.total > basic.total);
});

test('fence estimate includes material, installation, gates, and optional wicket', () => {
  const defaults = createDefaultAdditionalCalculatorValue('zabory-vorota');
  const withWicket = { ...defaults, wicket: true };
  const basic = calculateAdditionalCalculatorEstimate(defaults, additionalCalculatorBasePrices, 'ru');
  const expanded = calculateAdditionalCalculatorEstimate(withWicket, additionalCalculatorBasePrices, 'ru');

  assert.ok(expanded.materials > basic.materials);
  assert.ok(expanded.works > basic.works);
});

test('cleaning shows crew time and optional service charges without material rows', () => {
  const defaults = createDefaultAdditionalCalculatorValue('cleaning-omsk');
  const extras = { ...defaults, extras: { windows: true, furniture: true } };
  const basic = calculateAdditionalCalculatorEstimate(defaults, additionalCalculatorBasePrices, 'en');
  const expanded = calculateAdditionalCalculatorEstimate(extras, additionalCalculatorBasePrices, 'en');

  assert.match(basic.duration, /hr/);
  assert.equal(basic.materials, 0);
  assert.equal(expanded.total - basic.total, additionalCalculatorBasePrices.cleaningWindows + additionalCalculatorBasePrices.cleaningFurniture);
});

test('admin rate lists are distinct and include editable coefficients', () => {
  const equipmentRates = getAdditionalRateOptions('spectehnika-omsk', 'ru');
  const furnitureRates = getAdditionalRateOptions('mebel-zakaz', 'en');

  assert.ok(equipmentRates.find((option) => option.key === 'equipmentShiftDiscount')?.step === 0.01);
  assert.ok(furnitureRates.some((option) => option.key === 'furnitureWorkPerM'));
  assert.ok(!furnitureRates.some((option) => option.key.startsWith('equipment')));
});
