import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateCalculatorRoi, calculatorRoiAssumptions } from './calculator-roi.ts';

test('ROI model calculates additional inquiries and contribution from disclosed assumptions', () => {
  const estimate = calculateCalculatorRoi(4_200, 48_500);

  assert.equal(estimate.extraInquiries, 34);
  assert.equal(
    estimate.estimatedMonthlyContributionRub,
    34 * 0.35 * 48_500 * 0.22,
  );
  assert.equal(estimate.paybackMonths, 1);
  assert.equal(calculatorRoiAssumptions.moduleCostRub, 12_000);
});

test('ROI model keeps a longer payback when traffic and average order are low', () => {
  const estimate = calculateCalculatorRoi(500, 5_000);

  assert.equal(estimate.extraInquiries, 4);
  assert.equal(estimate.paybackMonths, 8);
});
