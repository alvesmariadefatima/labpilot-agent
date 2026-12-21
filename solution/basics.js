export function sumNumbers(numbers) {
  if (!Array.isArray(numbers) || !numbers.every(Number.isFinite)) {
    throw new TypeError('numbers deve ser um array de numeros finitos');
  }
  return numbers.reduce((total, number) => total + number, 0);
}

export function reverseText(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text deve ser uma string');
  }
  return Array.from(text).reverse().join('');
}

export function countVowels(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text deve ser uma string');
  }
  return (text.match(/[aeiou]/gi) || []).length;
}
