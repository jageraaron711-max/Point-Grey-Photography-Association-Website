import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMailtoUrl } from './emailLinks';

test('buildMailtoUrl builds a clean mailto URI with recipient only', () => {
  const url = buildMailtoUrl({ to: '  jageraaron711@gmail.com  ' });
  assert.equal(url, 'mailto:jageraaron711@gmail.com');
});

test('buildMailtoUrl supports multiple recipients joined by comma', () => {
  const url = buildMailtoUrl({
    to: [' hcxfr1230@gmail.com ', ' jageraaron711@gmail.com '],
    subject: '[PGPA Editorial] Inquiry',
  });

  assert.equal(
    url,
    'mailto:hcxfr1230@gmail.com,jageraaron711@gmail.com?subject=%5BPGPA%20Editorial%5D%20Inquiry'
  );
});

test('buildMailtoUrl encodes subject and multiline bilingual body using %20 spaces', () => {
  const body = '申请单号：PGPA-GEAR-001\n器材：Sony A7R VI';
  const url = buildMailtoUrl({
    to: 'jageraaron711@gmail.com',
    subject: '  [PGPA 器材租借申请] Aaron  ',
    body,
  });

  assert.ok(url.startsWith('mailto:jageraaron711@gmail.com?'));
  assert.ok(!url.includes('+'));
  const query = url.slice(url.indexOf('?') + 1);
  const params = new URLSearchParams(query);
  assert.equal(params.get('subject'), '[PGPA 器材租借申请] Aaron');
  assert.equal(params.get('body'), body);
});

test('buildMailtoUrl omits blank subject or body parameters', () => {
  const url = buildMailtoUrl({
    to: 'justin930408@gmail.com',
    subject: '   ',
    body: '   ',
  });

  assert.equal(url, 'mailto:justin930408@gmail.com');
});
