// presence.js — PURE presence model (no DOM, no Phaser, no timers). v2.3.
// Simulates the real plan:
//   LD2410C mmWave radar OUT pin ──> ESP32-S3 GPIO ──> after N s with no presence the face goes to sleep
//   (OLEDs blank/eyes closed, no voice); when presence returns the S3 wakes the mini PC as a USB HID
//   keyboard and plays the wake animation + greeting.
// Mapping to the firmware later: radarOut(level) = digitalRead(RADAR_OUT_PIN) each loop,
// step(now) = the same loop tick, events 'sleep' / 'wake' = start / stop the standby face and send the HID wake.
// Every function returns a NEW state and a list of events; time is always passed in (ms).

export const DEFAULT_TIMEOUT_MS = 60_000;      // demo default
export const MIN_TIMEOUT_MS = 5_000;
export const MAX_TIMEOUT_MS = 3_600_000;
export const TIMEOUT_CHOICES_S = [15, 30, 60, 180, 600];

export const clampTimeout = (ms) => Math.min(MAX_TIMEOUT_MS, Math.max(MIN_TIMEOUT_MS, Math.round(Number(ms) || DEFAULT_TIMEOUT_MS)));

export function createPresence(now, { timeoutMs = DEFAULT_TIMEOUT_MS, present = true } = {}) {
  return { present: !!present, since: now, standby: false, timeoutMs: clampTimeout(timeoutMs) };
}

// Radar OUT level changed (or was re-read). true = somebody is there.
export function radarOut(p, level, now) {
  const events = [];
  if (level) {
    if (!p.present || p.standby) events.push(p.standby ? 'wake' : 'arrive');
    return { state: { ...p, present: true, since: p.present && !p.standby ? p.since : now, standby: false }, events };
  }
  if (p.present) events.push('leave');
  return { state: { ...p, present: false, since: p.present ? now : p.since }, events };
}

// Advance the clock. Falls asleep once nobody has been there for timeoutMs.
export function step(p, now) {
  if (!p.present && !p.standby && now - p.since >= p.timeoutMs) {
    return { state: { ...p, standby: true }, events: ['sleep'] };
  }
  return { state: p, events: [] };
}

export function setTimeoutMs(p, ms) { return { ...p, timeoutMs: clampTimeout(ms) }; }

// Next value of the delay when the user taps the setting.
export function nextTimeoutMs(ms) {
  const i = TIMEOUT_CHOICES_S.findIndex((s) => s * 1000 >= ms);
  const cur = i < 0 ? TIMEOUT_CHOICES_S.length - 1 : i;
  return TIMEOUT_CHOICES_S[(cur + 1) % TIMEOUT_CHOICES_S.length] * 1000;
}

export function remainingMs(p, now) {
  if (p.present || p.standby) return null;
  return Math.max(0, p.timeoutMs - (now - p.since));
}

// 'present' | 'counting' | 'standby'
export function statusOf(p) { return p.present ? 'present' : p.standby ? 'standby' : 'counting'; }

// Compact duration: 45 s, 3 min, 1 min 30 s.
export function fmtDuration(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60), r = s % 60;
  return r ? `${m} min ${r} s` : `${m} min`;
}
