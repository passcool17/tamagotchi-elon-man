import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DIMS, heightMM, headBottomZ, ROBOT, grilleSlots } from '../src/ui/robot.js';

test('v2.2 robot is drawn to the print-v2 dimensions (338.6 mm tall, head 130 mm wide)', () => {
  assert.ok(Math.abs(heightMM() - 338.6) < 0.01);
  assert.equal(DIMS.head.w, 130);
  assert.equal(DIMS.base.h + DIMS.body.h, 216);
  assert.ok(Math.abs(headBottomZ() - 256.6) < 0.01, 'head flat 82 mm under its top');
  assert.equal(DIMS.plate.w, 105.5); assert.equal(DIMS.plate.h, 68.85);
});

test('one scale for every part, and the whole robot fits between the HUD and the buttons', () => {
  assert.ok(Math.abs(ROBOT.rx * 2 / ROBOT.mm - 130) < 1e-9);
  assert.ok(Math.abs(ROBOT.bodyWTop / ROBOT.mm - 120) < 1e-9 && Math.abs(ROBOT.bodyH / ROBOT.mm - 180) < 1e-9);
  assert.ok(Math.abs((ROBOT.floor - ROBOT.headTop) / ROBOT.mm - 338.6) < 1e-9);
  assert.ok(ROBOT.headTop > 400, 'below the stat bars');
  assert.ok(ROBOT.floor < 1240, 'above the buttons');
});

test('v2.3.2 speaker grille matches print-v3 P01: 44×27 mm, 11 slots, world z 145', () => {
  const s = DIMS.speaker;
  assert.equal(s.w, 44); assert.equal(s.h, 27);
  assert.equal(s.slotW, 2); assert.equal(s.pitch, 3.6);
  assert.equal(s.zWorld, 145);
  assert.equal(s.zFromBodyBottom, s.zWorld - DIMS.base.h); // 109, RECESS 0
  const slots = grilleSlots();
  assert.equal(slots.length, s.slots);
  assert.equal(s.slots, 11);
  assert.equal(slots[5].x, 0);
  assert.ok(Math.abs(slots[5].h - 13.5) < 1e-9);
  assert.equal(slots[0].x, -18);
  assert.equal(slots[10].x, 18);
  const speakerZ = DIMS.base.h + s.zFromBodyBottom;
  assert.ok(Math.abs(ROBOT.speakerY - (ROBOT.floor - speakerZ * ROBOT.mm)) < 1e-9);
  assert.ok(Math.abs(ROBOT.speakerW / ROBOT.mm - 44) < 1e-9);
  assert.ok(Math.abs(ROBOT.speakerH / ROBOT.mm - 27) < 1e-9);
});
