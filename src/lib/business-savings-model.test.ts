import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BUSINESS_SAVINGS_ASSUMPTIONS,
  calculateBusinessSavings,
} from './business-savings-model.ts';

test('business savings model compares a 3–30 person team over one to three years', () => {
  assert.equal(BUSINESS_SAVINGS_ASSUMPTIONS.minimumTeamSize, 3);
  assert.equal(BUSINESS_SAVINGS_ASSUMPTIONS.maximumTeamSize, 30);

  for (const teamSize of [3, 5, 12, 30]) {
    const result = calculateBusinessSavings(teamSize);
    assert.equal(result.teamSize, teamSize);
    assert.deepEqual(result.periods.map(({ months }) => months), [12, 24, 36]);
    assert.deepEqual(
      result.periods.map(({ cloudTotal }) => cloudTotal),
      [12, 24, 36].map((months) => teamSize * 1200 * months),
    );
    assert.deepEqual(
      result.periods.map(({ customTotal }) => customTotal),
      [12, 24, 36].map((months) => 39000 + 400 * months),
    );
  }
});

test('break-even month is the first month cumulative custom cost is no higher than cloud cost', () => {
  for (const teamSize of [3, 5, 12, 30]) {
    const { breakEvenMonths } = calculateBusinessSavings(teamSize);
    assert.ok(breakEvenMonths);
    const before = breakEvenMonths - 1;
    const after = breakEvenMonths;
    assert.ok(teamSize * 1200 * before < 39000 + 400 * before);
    assert.ok(teamSize * 1200 * after >= 39000 + 400 * after);
  }
});

test('comparison keeps a negative difference when cloud is cheaper over a short period', () => {
  const firstYear = calculateBusinessSavings(3).periods[0];
  assert.equal(firstYear.difference, -600);
});
