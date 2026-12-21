import test from 'node:test';
import assert from 'node:assert/strict';
import { isCorrectAnswer, pickQuestions } from '../quiz.js';

test('seleciona perguntas distintas para cada nivel de dificuldade', () => {
  const beginner = pickQuestions('beginner', 8, () => 0).map(question => question.topic);
  const intermediate = pickQuestions('intermediate', 6, () => 0).map(question => question.topic);
  const advanced = pickQuestions('advanced', 6, () => 0).map(question => question.topic);
  assert.ok(beginner.includes('variaveis'));
  assert.ok(intermediate.includes('filter e map'));
  assert.ok(advanced.includes('complexidade'));

  for (const difficulty of ['beginner', 'intermediate', 'advanced']) {
    const selected = pickQuestions(difficulty, 5, () => 0);
    assert.equal(selected.length, 5);
    assert.equal(new Set(selected).size, 5);
  }
});

test('rejeita nivel ou quantidade invalidos', () => {
  assert.throws(() => pickQuestions('unknown'), RangeError);
  assert.throws(() => pickQuestions('beginner', 0), RangeError);
  assert.throws(() => pickQuestions('beginner', 100), RangeError);
});

test('avalia alternativas sem diferenciar espacos ou maiusculas', () => {
  const question = { correct: 'B' };
  assert.equal(isCorrectAnswer(question, ' b '), true);
  assert.equal(isCorrectAnswer(question, 'A'), false);
  assert.equal(isCorrectAnswer(question, null), false);
});
