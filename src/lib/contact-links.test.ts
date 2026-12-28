import assert from 'node:assert/strict';
import test from 'node:test';
import { createApiEndpointUrl, createEmailDraftUrl, createLeadEndpointUrl, EMAIL_ADDRESS } from './contact-links.ts';

test('email drafts target the configured work inbox and encode the estimate', () => {
  const url = createEmailDraftUrl('Смета CRM', 'Итого: 39 000 ₽\nСрок: 10–14 дней');
  assert.ok(url.startsWith(`mailto:${EMAIL_ADDRESS}?`));
  assert.match(decodeURIComponent(url), /Итого: 39 000 ₽/);
  assert.match(decodeURIComponent(url), /Срок: 10–14 дней/);
});

test('lead endpoint URL stays inside the artifact base path in Replit and root on shared hosting', () => {
  assert.equal(
    createLeadEndpointUrl('/developer-portfolio/', 'https://preview.example'),
    'https://preview.example/developer-portfolio/api/send-lead',
  );
  assert.equal(
    createLeadEndpointUrl('./', 'https://developer-omsk.ru'),
    'https://developer-omsk.ru/api/send-lead',
  );
});

test('BV OS availability endpoint stays inside the artifact base path', () => {
  assert.equal(
    createApiEndpointUrl('/developer-portfolio/', 'https://preview.example', 'bv-os-showcase.php'),
    'https://preview.example/developer-portfolio/api/bv-os-showcase.php',
  );
  assert.equal(
    createApiEndpointUrl('./', 'https://developer-omsk.ru', 'bv-os-showcase.php'),
    'https://developer-omsk.ru/api/bv-os-showcase.php',
  );
});
