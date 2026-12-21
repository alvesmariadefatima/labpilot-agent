import test from 'node:test';
import assert from 'node:assert/strict';

const target = process.env.LAB_TARGET || 'starter';
const { sumNumbers, reverseText, countVowels } = await import(`../${target}/basics.js`);

test('desafio 1: soma arrays de numeros e aceita array vazio', () => {
  assert.equal(sumNumbers([2, 3, 5]), 10);
  assert.equal(sumNumbers([-4, 4]), 0);
  assert.equal(sumNumbers([]), 0);
});

test('desafio 1: rejeita entrada que nao seja um array de numeros finitos', () => {
  assert.throws(() => sumNumbers('1,2'), TypeError);
  assert.throws(() => sumNumbers([1, '2']), TypeError);
  assert.throws(() => sumNumbers([Infinity]), TypeError);
});

test('desafio 2: inverte texto preservando emojis simples', () => {
  assert.equal(reverseText('casa'), 'asac');
  assert.equal(reverseText('A🙂B'), 'B🙂A');
  assert.equal(reverseText(''), '');
});

test('desafio 2: rejeita entrada que nao seja texto', () => {
  assert.throws(() => reverseText(123), TypeError);
});

test('desafio 3: conta vogais sem diferenciar maiusculas', () => {
  assert.equal(countVowels('Programacao'), 5);
  assert.equal(countVowels('AEIOU'), 5);
  assert.equal(countVowels('rhythm'), 0);
  assert.equal(countVowels(''), 0);
});

test('desafio 3: rejeita entrada que nao seja texto', () => {
  assert.throws(() => countVowels(null), TypeError);
});
