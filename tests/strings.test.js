import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EN, FR, t, getLang } from '../src/strings.js';

test('English and French have exactly the same keys, no empty text', () => {
  assert.deepEqual(Object.keys(EN).sort(), Object.keys(FR).sort());
  for (const [k, v] of [...Object.entries(EN), ...Object.entries(FR)]) assert.ok(v.length > 3, k);
});

test('placeholders match between languages', () => {
  const ph = (s) => (s.match(/\{\w+\}/g) || []).sort().join();
  for (const k of Object.keys(EN)) assert.equal(ph(FR[k]), ph(EN[k]), k);
});

test('French keeps its accents and fits: at most 1.6x the English length, buttons ≤ 24 characters', () => {
  assert.match(FR.msgStandby, /é|’/); assert.match(FR.radarPresent, /é/); assert.match(FR.btnEnter, /pièce/);
  assert.match(FR.standbyHint, /…/);
  for (const k of Object.keys(EN)) assert.ok(FR[k].length <= Math.ceil(EN[k].length * 1.6), `${k} too long in French`);
  for (const k of ['btnEnter', 'btnLeave']) { assert.ok(EN[k].length <= 24 && FR[k].length <= 24, k); }
});

test('t() fills variables, falls back to English then to the key; ?lang=en switches', () => {
  assert.equal(t('lineCountdown', { s: '42 s', d: '60 s' }, 'fr'), 'dodo dans 42 s · délai 60 s');
  assert.equal(t('lineCountdown', { s: '42 s', d: '60 s' }, 'en'), 'asleep in 42 s · delay 60 s');
  assert.equal(t('nope', {}, 'fr'), 'nope');
  assert.equal(getLang('?lang=en'), 'en'); assert.equal(getLang(''), 'fr'); assert.equal(getLang('?lang=xx'), 'fr');
});
