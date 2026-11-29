import { describe, it, expect } from 'vitest';
import { bodies, classifyD1, validatePosition, SWISS, SIDEREAL, SPEED, type Body, type RawPosition } from '../../src/core/astronomy/contract';
const good = { longitude: 350, speed: -0.05, flags: SWISS | SIDEREAL | SPEED };
describe('strict ephemeris contract', () => {
  it('rejects Moshier fallback and missing flags', () => {
    for (const flags of [4 | SIDEREAL | SPEED, SWISS, -1, 0, 3 | SIDEREAL | SPEED]) expect(() => validatePosition({...good, flags})).toThrow();
  });
  it('rejects nonfinite output', () => expect(() => validatePosition({...good, speed: Infinity})).toThrow());
  it('derives opposite Ketu and whole-sign houses from synthetic input', () => {
    const raw = Object.fromEntries(bodies.map(b => [b, good])) as Record<Body, RawPosition>;
    const chart = classifyD1(raw, 0);
    expect(chart).toHaveLength(9);
    expect(chart.find(p => p.graha === 'ketu')).toMatchObject({longitude:170, house:6, speed:-0.05});
  });
});
