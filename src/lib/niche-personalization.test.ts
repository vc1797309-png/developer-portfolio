import assert from 'node:assert/strict';
import test from 'node:test';
import { getNichePersonalization, nichePersonalization, type PortfolioNiche } from './niche-personalization.ts';

class MemoryStorage {
  private readonly values = new Map<string, string>();

  getItem(key: string) {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string) {
    this.values.set(key, value);
  }
}

test('all supported niche parameters select the matching demo and estimator type', () => {
  const expected: Record<PortfolioNiche, [string, string, string]> = {
    auto: ['crm', 'b2b', 'autocraft-55'],
    mebel: ['erp', 'b2b', 'irtysh-mebel-pro'],
    remont: ['company', 'concept', 'siberian-master-55'],
    clinic: ['crm', 'b2b', 'dentalflow'],
    delivery: ['crm', 'b2b', 'omsk-delivery-55'],
    catalog: ['catalog', 'concept', 'hlebny-omsk'],
  };

  for (const [niche, [project, surface, id]] of Object.entries(expected) as [PortfolioNiche, [string, string, string]][]) {
    const fromCampaign = getNichePersonalization(`?utm_campaign=${niche}`);
    const fromNiche = getNichePersonalization(`?niche=${niche}`);
    for (const result of [fromCampaign, fromNiche]) {
      assert.ok(result);
      assert.equal(result.project, project);
      assert.equal(result.target.surface, surface);
      assert.equal(result.target.id, id);
      assert.equal(result.niche, niche);
    }
  }
});

test('a supported niche parameter takes precedence over an unrelated campaign value', () => {
  assert.equal(getNichePersonalization('?utm_campaign=spring&niche=auto')?.niche, 'auto');
});

test('a valid niche is retained for the current tab session and restored without a query', () => {
  const storage = new MemoryStorage();
  assert.equal(getNichePersonalization('?utm_campaign=mebel', storage)?.niche, 'mebel');
  assert.equal(getNichePersonalization('', storage)?.niche, 'mebel');
});

test('an explicit unsupported campaign does not reuse a stale niche', () => {
  const storage = new MemoryStorage();
  storage.setItem('developer-portfolio:niche', 'auto');
  assert.equal(getNichePersonalization('?utm_campaign=spring', storage), null);
});

test('the niche map contains exactly the six values from the brief', () => {
  assert.deepEqual(Object.keys(nichePersonalization), ['auto', 'mebel', 'remont', 'clinic', 'delivery', 'catalog']);
});
