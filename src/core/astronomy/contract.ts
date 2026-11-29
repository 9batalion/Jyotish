import { normalizeDegrees, signIndex, nakshatraIndex, pada, wholeSignHouse } from '../jyotish/angles';

export const bodies = ['sun','moon','mercury','venus','mars','jupiter','saturn','rahu'] as const;
export type Body = typeof bodies[number];
export type RawPosition = { longitude: number; speed: number; flags: number };
export const SWISS = 2, SIDEREAL = 65536, SPEED = 256;
export function validatePosition(p: RawPosition): RawPosition {
  if (!Number.isInteger(p.flags) || p.flags < 0 || (p.flags & 7) !== SWISS || (p.flags & SIDEREAL) === 0 || (p.flags & SPEED) === 0) throw new Error('Unverified ephemeris flags');
  if (!Number.isFinite(p.longitude) || !Number.isFinite(p.speed)) throw new Error('Nonfinite ephemeris result');
  return { ...p, longitude: normalizeDegrees(p.longitude) };
}
export function classifyD1(raw: Record<Body, RawPosition>, ascendant: number) {
  const asc = normalizeDegrees(ascendant);
  const validated = bodies.map(graha => ({ graha, ...validatePosition(raw[graha]) }));
  const rahu = validatePosition(raw.rahu);
  return [...validated, {graha: 'ketu' as const, ...rahu, longitude: normalizeDegrees(rahu.longitude + 180)}].map(p => ({
    ...p, signIndex: signIndex(p.longitude), house: wholeSignHouse(p.longitude, asc),
    nakshatraIndex: nakshatraIndex(p.longitude), pada: pada(p.longitude)
  }));
}
