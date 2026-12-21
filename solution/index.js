const UNITS = { d: 86400, h: 3600, m: 60, s: 1 };
export function parseDuration(text) {
  if (typeof text !== 'string') throw new TypeError('text must be a string');
  const parts = text.trim().split(/\s+/);
  if (parts.length === 1 && parts[0] === '') throw new RangeError('empty input');
  const seen = new Set();
  let total = 0;
  for (const p of parts) {
    const m = /^(\d+)([a-z])$/.exec(p);
    if (!m || !(m[2] in UNITS)) throw new RangeError(`invalid part: ${p}`);
    if (seen.has(m[2])) throw new RangeError(`repeated unit: ${m[2]}`);
    seen.add(m[2]);
    total += Number(m[1]) * UNITS[m[2]];
  }
  return total;
}
