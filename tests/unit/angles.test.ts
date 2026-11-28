import { describe, expect, it } from 'vitest';
import { normalizeDegrees, signIndex, nakshatraIndex, pada, wholeSignHouse } from '../../src/core/jyotish/angles';
describe('mathematical classification (not ephemeris)', () => {
 it('normalizes half-open circle', () => { expect(normalizeDegrees(360)).toBe(0); expect(normalizeDegrees(-1)).toBe(359); expect(normalizeDegrees(720)).toBe(0); });
 it('classifies boundaries', () => { expect(signIndex(30)).toBe(1); expect(nakshatraIndex(360)).toBe(0); expect(pada(0)).toBe(1); expect(pada(10)).toBe(4); expect(wholeSignHouse(30,0)).toBe(2); });
 it('rejects invalid numbers', () => expect(() => normalizeDegrees(Number.NaN)).toThrow());
});
