export function normalizeDegrees(angle: number): number { if (!Number.isFinite(angle)) throw new RangeError('Longitude must be finite'); return ((angle % 360) + 360) % 360; }
export function signIndex(longitude: number): number { return Math.floor(normalizeDegrees(longitude) / 30); }
export function nakshatraIndex(longitude: number): number { return Math.floor(normalizeDegrees(longitude) * 27 / 360); }
export function pada(longitude: number): number { return Math.floor(normalizeDegrees(longitude) * 108 / 360) % 4 + 1; }
export function wholeSignHouse(longitude: number, ascendantLongitude: number): number { return ((signIndex(longitude) - signIndex(ascendantLongitude) + 12) % 12) + 1; }
