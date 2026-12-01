import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createPresence, radarOut, step, setTimeoutMs, nextTimeoutMs, remainingMs, statusOf, fmtDuration, clampTimeout,
  DEFAULT_TIMEOUT_MS, MIN_TIMEOUT_MS, MAX_TIMEOUT_MS, TIMEOUT_CHOICES_S,
} from '../src/presence.js';

test('starts present, default delay 60 s, never sleeps while somebody is there', () => {
  let p = createPresence(0);
  assert.equal(p.timeoutMs, 60_000); assert.equal(DEFAULT_TIMEOUT_MS, 60_000);
  assert.equal(statusOf(p), 'present');
  const r = step(p, 10 * 3_600_000);
  assert.deepEqual(r.events, []); assert.equal(r.state.standby, false);
  assert.equal(remainingMs(p, 5000), null);
});

test('no presence: countdown, then exactly one sleep event at the delay', () => {
  let p = createPresence(0, { timeoutMs: 20_000 });
  let r = radarOut(p, false, 1000); p = r.state;
  assert.deepEqual(r.events, ['leave']); assert.equal(statusOf(p), 'counting');
  assert.equal(remainingMs(p, 11_000), 10_000);
  r = step(p, 20_999); assert.deepEqual(r.events, []); p = r.state;
  r = step(p, 21_000); assert.deepEqual(r.events, ['sleep']); p = r.state;
  assert.equal(statusOf(p), 'standby'); assert.equal(remainingMs(p, 30_000), null);
  r = step(p, 99_000); assert.deepEqual(r.events, [], 'sleep fires once');
});

test('radar trigger wakes from standby (wake event) and cancels a running countdown (arrive)', () => {
  let p = createPresence(0, { timeoutMs: 10_000 });
  p = radarOut(p, false, 0).state; p = step(p, 10_000).state;
  const r = radarOut(p, true, 12_000);
  assert.deepEqual(r.events, ['wake']); assert.equal(statusOf(r.state), 'present');
  let q = radarOut(createPresence(0, { timeoutMs: 10_000 }), false, 0).state;
  const a = radarOut(q, true, 5_000);
  assert.deepEqual(a.events, ['arrive']);
  assert.deepEqual(step(a.state, 60_000).events, [], 'countdown cancelled');
});

test('repeated radar levels are idempotent and states are never mutated', () => {
  const p0 = createPresence(0);
  const a = radarOut(p0, true, 100);
  assert.deepEqual(a.events, []); assert.equal(a.state.since, 0);
  const frozen = Object.freeze({ ...p0 });
  radarOut(frozen, false, 5); step(frozen, 1e9); setTimeoutMs(frozen, 9000);
  let p = radarOut(p0, false, 50).state;
  const again = radarOut(p, false, 9000);
  assert.deepEqual(again.events, []); assert.equal(again.state.since, 50, 'countdown not restarted');
});

test('delay is clamped and the tap cycle visits every choice and wraps', () => {
  assert.equal(clampTimeout(1), MIN_TIMEOUT_MS); assert.equal(clampTimeout(1e12), MAX_TIMEOUT_MS);
  assert.equal(clampTimeout('abc'), DEFAULT_TIMEOUT_MS);
  assert.equal(setTimeoutMs(createPresence(0), 15_000).timeoutMs, 15_000);
  let ms = 60_000; const seen = [];
  for (let i = 0; i < TIMEOUT_CHOICES_S.length; i++) { ms = nextTimeoutMs(ms); seen.push(ms / 1000); }
  assert.deepEqual(seen.sort((a, b) => a - b), TIMEOUT_CHOICES_S);
  assert.equal(nextTimeoutMs(600_000), 15_000);
});

test('a shorter delay applies to the countdown already running', () => {
  let p = radarOut(createPresence(0, { timeoutMs: 60_000 }), false, 0).state;
  p = setTimeoutMs(p, 15_000);
  assert.deepEqual(step(p, 15_000).events, ['sleep']);
});

test('duration format', () => {
  assert.equal(fmtDuration(45_000), '45 s'); assert.equal(fmtDuration(180_000), '3 min');
  assert.equal(fmtDuration(90_000), '1 min 30 s'); assert.equal(fmtDuration(1), '1 s'); assert.equal(fmtDuration(0), '0 s');
});
