import test from 'node:test';
import assert from 'node:assert/strict';
import {
  captureCampaignAttribution,
  getBvOsSessionContext,
  isDemoUnavailable,
  readDemoHttpStatus,
  trackViewedDemo,
} from './bv-os-tracking.ts';

class MemoryStorage {
  private values = new Map<string, string>();
  getItem(key: string) { return this.values.get(key) ?? null; }
  setItem(key: string, value: string) { this.values.set(key, value); }
}

test('UTM values persist in the session and later URL values update only supplied keys', () => {
  const storage = new MemoryStorage();
  assert.deepEqual(
    captureCampaignAttribution(storage, '?utm_source=yandex&utm_medium=cpc&utm_campaign=spring'),
    { source: 'yandex', medium: 'cpc', campaign: 'spring' },
  );
  assert.deepEqual(
    captureCampaignAttribution(storage, '?utm_campaign=summer'),
    { source: 'yandex', medium: 'cpc', campaign: 'summer' },
  );
});

test('viewed demo names are unique, normalized, and included with UTM context', () => {
  const storage = new MemoryStorage();
  captureCampaignAttribution(storage, '?utm_source=2gis');
  trackViewedDemo(storage, 'AutoCraft 55');
  trackViewedDemo(storage, 'autocraft-55');
  trackViewedDemo(storage, 'DentalFlow');
  assert.deepEqual(getBvOsSessionContext(storage), {
    viewedDemos: ['AutoCraft 55', 'DentalFlow'],
    utm: { source: '2gis', medium: '', campaign: '' },
  });
});

test('demo status matching accepts IDs and display names; only HTTP 200 is available', () => {
  const statuses = { 'autocraft-55': 503, 'DentalFlow': 200 };
  assert.equal(readDemoHttpStatus(statuses, 'autocraft-55', 'AutoCraft 55'), 503);
  assert.equal(readDemoHttpStatus(statuses, 'dentalflow'), 200);
  assert.equal(isDemoUnavailable(503), true);
  assert.equal(isDemoUnavailable(200), false);
  assert.equal(isDemoUnavailable(undefined), false);
});
