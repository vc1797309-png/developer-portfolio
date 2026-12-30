import assert from 'node:assert/strict';
import test from 'node:test';
import { isViewportRangeVisible, shouldShowFloatingEstimate, shouldShowMobileContactCta } from './floating-estimate.ts';

test('floating estimate stays hidden until a visitor changes a tariff or option', () => {
  assert.equal(shouldShowFloatingEstimate(false, 1800, 800), false);
  assert.equal(shouldShowFloatingEstimate(true, 800, 800), false);
  assert.equal(shouldShowFloatingEstimate(true, 801, 800), true);
  assert.equal(shouldShowFloatingEstimate(true, 1800, 800, true), false);
});

test('sticky contact button stays out of the way of the contact section and legal notes', () => {
  assert.equal(shouldShowMobileContactCta(401, false), true);
  assert.equal(shouldShowMobileContactCta(1400, true), false);
  assert.equal(shouldShowMobileContactCta(1400, false, true), false);
  assert.equal(isViewportRangeVisible(700, 900, 800), true);
  assert.equal(isViewportRangeVisible(-200, 0, 800), false);
});
