import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wheelZoomDelta, wheelZoomBlend } from '../src/utils/wheel-zoom.ts';

test('coalescing small trackpad deltas preserves the same zoom distance', () => {
  const small = Array.from({length:15}, () => wheelZoomDelta(8, 0, 720)).reduce((a,b)=>a+b,0);
  assert.ok(Math.abs(small - wheelZoomDelta(120, 0, 720)) < 1e-10);
  assert.ok(Math.abs(wheelZoomDelta(1, 0, 720)) < 0.002);
});

test('wheel directions cancel and line/page units retain their magnitude', () => {
  assert.equal(wheelZoomDelta(120,0,720) + wheelZoomDelta(-120,0,720), 0);
  assert.equal(wheelZoomDelta(3,1,720), wheelZoomDelta(48,0,720));
  assert.equal(wheelZoomDelta(1,2,720), wheelZoomDelta(720,0,720));
});

test('an older animation timestamp cannot reverse zoom or overshoot after a stall', () => {
  assert.equal(wheelZoomBlend(-6), 0);
  assert.equal(wheelZoomBlend(0), 0);
  assert.ok(wheelZoomBlend(16) > 0 && wheelZoomBlend(16) < 1);
  assert.equal(wheelZoomBlend(500), wheelZoomBlend(50));
});
