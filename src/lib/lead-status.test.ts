import assert from 'node:assert/strict';
import test from 'node:test';
import {
  LAST_LEAD_STATUS_CODE_KEY,
  LeadStatusError,
  loadLeadStatusCode,
  lookupLeadStatus,
  normalizeLeadProgressStage,
  normalizeLeadStatusCode,
  saveLeadStatusCode,
} from './lead-status.ts';

class MemoryStorage {
  private values = new Map<string, string>();

  getItem(key: string) {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string) {
    this.values.set(key, value);
  }
}

test('status codes normalize a leading hash and reject unrelated or malformed references', () => {
  assert.equal(normalizeLeadStatusCode('#omsk-a1b2'), 'OMSK-A1B2');
  assert.equal(normalizeLeadStatusCode('DO-260101-AABBCC'), null);
  assert.equal(normalizeLeadStatusCode('OMSK-12'), null);
  assert.equal(normalizeLeadStatusCode('OMSK-ABCD/../x'), null);
});

test('the last BV OS code persists in storage and ignores invalid input', () => {
  const storage = new MemoryStorage();
  assert.equal(saveLeadStatusCode('#OMSK-A1B2', storage), 'OMSK-A1B2');
  assert.equal(storage.getItem(LAST_LEAD_STATUS_CODE_KEY), 'OMSK-A1B2');
  assert.equal(loadLeadStatusCode(storage), 'OMSK-A1B2');
  assert.equal(saveLeadStatusCode('DO-260101-AABBCC', storage), null);
});

test('BV OS statuses map to the three customer-facing progress stages', () => {
  assert.equal(normalizeLeadProgressStage('accepted'), 'accepted');
  assert.equal(normalizeLeadProgressStage('in_review'), 'review');
  assert.equal(normalizeLeadProgressStage('КП и прототип готовы'), 'proposal_ready');
  assert.equal(normalizeLeadProgressStage('quote_ready'), 'proposal_ready');
  assert.equal(normalizeLeadProgressStage('unknown_internal_status'), null);
});

test('status lookup uses the same-origin API proxy and consumes nested CRM status', async () => {
  let requestedUrl = '';
  const result = await lookupLeadStatus(
    '#OMSK-A1B2',
    '/developer-portfolio/',
    'https://preview.example',
    async (input) => {
      requestedUrl = String(input);
      return new Response(JSON.stringify({ success: true, data: { lead: { status: 'in_review' } } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    },
  );
  assert.equal(requestedUrl, 'https://preview.example/developer-portfolio/api/lead-status/OMSK-A1B2');
  assert.deepEqual(result, { code: 'OMSK-A1B2', stage: 'review' });
});

test('status lookup reports not-found without exposing backend details', async () => {
  await assert.rejects(
    lookupLeadStatus('OMSK-A1B2', './', 'https://developer-omsk.ru', async () => new Response(null, { status: 404 })),
    (error) => error instanceof LeadStatusError && error.kind === 'not-found',
  );
});
