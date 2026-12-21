const SECONDS = { d: 86400, h: 3600, m: 60, s: 1 };

export function parseDuration(text) {
  if (typeof text !== 'string') throw new TypeError('text deve ser string');
  const parts = text.trim().split(/\s+/);
  if (parts[0] === '') throw new RangeError('string vazia');
  const seen = new Set();
  let total = 0;
  for (const part of parts) {
    const match = /^(\d+)([a-z])$/.exec(part);
    if (!match) throw new RangeError(`formato invalido: ${part}`);
    const [, value, unit] = match;
    if (!(unit in SECONDS)) throw new RangeError(`unidade ${unit} invalida`);
    if (seen.has(unit)) throw new RangeError(`unidade repetida: ${unit}`);
    seen.add(unit);
    total += Number(value) * SECONDS[unit];
  }
  return total;
}
