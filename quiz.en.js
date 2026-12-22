// English translations, index-aligned with the Portuguese bank in quiz.js.
// Code snippets keep their original identifiers; only prose is translated.
export const questionBankEn = {
  beginner: [
    { topic: 'variables', prompt: 'What value will be printed?\nlet pontos = 3;\npontos = pontos + 2;\nconsole.log(pontos);', options: { A: '3', B: '5', C: '32', D: 'An error' }, explanation: 'The variable starts at 3 and receives 3 + 2. The new value is 5.' },
    { topic: 'conditionals', prompt: "Which word will be printed?\nconst idade = 16;\nif (idade >= 18) {\n  console.log('adulto');\n} else {\n  console.log('menor');\n}", options: { A: 'adulto', B: 'menor', C: '16', D: 'Nothing' }, explanation: 'Since 16 >= 18 is false, the else block runs.' },
    { topic: 'loops', prompt: 'What is the final value of total?\nlet total = 0;\nfor (let i = 1; i <= 3; i++) {\n  total += i;\n}', options: { A: '3', B: '5', C: '6', D: '7' }, explanation: 'The loop adds 1, then 2, then 3: 1 + 2 + 3 = 6.' },
    { topic: 'arrays', prompt: 'Which value is in nomes[1]?\nconst nomes = ["Ana", "Bia", "Caio"];', options: { A: 'Ana', B: 'Bia', C: 'Caio', D: 'It does not exist' }, explanation: 'Indexes start at zero: nomes[0] is Ana and nomes[1] is Bia.' },
    { topic: 'functions', prompt: 'What does the call dobro(4) return?\nfunction dobro(numero) {\n  return numero * 2;\n}', options: { A: '2', B: '4', C: '6', D: '8' }, explanation: 'The function multiplies the argument by 2; 4 * 2 = 8.' },
    { topic: 'logical operators', prompt: 'What is the result of the expression?\ntrue && false', options: { A: 'true', B: 'false', C: '0', D: 'An error' }, explanation: 'The && operator is only true when both sides are true.' },
    { topic: 'remainder', prompt: 'What value does the expression 7 % 2 produce?', options: { A: '2', B: '3', C: '1', D: '3.5' }, explanation: 'The % operator returns the remainder. 7 divided by 2 leaves remainder 1.' },
    { topic: 'loops', prompt: 'How many times is the message printed?\nfor (let i = 0; i < 4; i++) {\n  console.log("oi");\n}', options: { A: '3', B: '4', C: '5', D: 'Infinitely' }, explanation: 'i goes through 0, 1, 2 and 3. That is four repetitions.' },
  ],
  intermediate: [
    { topic: 'filter and map', prompt: 'Which text will be printed?\nconst nums = [1, 2, 3, 4];\nconsole.log(nums.filter(n => n % 2 === 0).map(n => n * 2).join(","));', options: { A: '2,4', B: '4,8', C: '2,4,6,8', D: '8' }, explanation: 'filter keeps 2 and 4; map doubles them, giving 4 and 8.' },
    { topic: 'nested loops', prompt: 'What is the final value of total?\nlet total = 0;\nfor (let i = 0; i < 2; i++) {\n  for (let j = 0; j < 3; j++) total++;\n}', options: { A: '2', B: '3', C: '5', D: '6' }, explanation: 'The inner loop runs 3 times for each of the 2 outer iterations: 2 * 3 = 6.' },
    { topic: 'functions and parameters', prompt: 'What does calling saudacao() with no argument return?\nfunction saudacao(nome = "dev") {\n  return `Oi ${nome}`;\n}', options: { A: 'Oi', B: 'Oi dev', C: 'dev Oi', D: 'undefined' }, explanation: 'Since no argument was passed, the parameter uses the default value "dev".' },
    { topic: 'arrays and slice', prompt: 'Which text will be printed?\nconst valores = [2, 4, 6, 8];\nconsole.log(valores.slice(1, 3).join(","));', options: { A: '2,4', B: '4,6', C: '4,6,8', D: '6,8' }, explanation: 'slice includes start index 1 and stops before end index 3: the values are 4 and 6.' },
    { topic: 'objects', prompt: 'Which value will be printed?\nconst conta = { saldo: 10 };\nconta.saldo += 5;\nconsole.log(conta.saldo);', options: { A: '5', B: '10', C: '15', D: '105' }, explanation: 'The saldo property is updated by adding 5 to the initial value 10.' },
    { topic: 'logical operators', prompt: 'What is the result?\nfalse || (true && true)', options: { A: 'true', B: 'false', C: 'undefined', D: 'An error' }, explanation: 'The parentheses evaluate true && true first as true; false || true is also true.' },
  ],
  advanced: [
    { topic: 'recursion', prompt: 'What value does fatorial(4) return?\nfunction fatorial(n) {\n  if (n <= 1) return 1;\n  return n * fatorial(n - 1);\n}', options: { A: '10', B: '16', C: '24', D: '4' }, explanation: 'The recursion computes 4 * 3 * 2 * 1, which is 24.' },
    { topic: 'complexity', prompt: 'What is the complexity of this algorithm in terms of n?\nfor (let i = 0; i < n; i++) {\n  for (let j = 0; j < n; j++) {\n    console.log(i, j);\n  }\n}', options: { A: 'O(1)', B: 'O(log n)', C: 'O(n)', D: 'O(n^2)' }, explanation: 'There are n inner iterations for each of the n outer iterations: n * n operations.' },
    { topic: 'closures', prompt: 'Which value will be printed?\nfunction criarContador() {\n  let valor = 0;\n  return () => ++valor;\n}\nconst contar = criarContador();\ncontar();\nconsole.log(contar());', options: { A: '0', B: '1', C: '2', D: 'An error' }, explanation: 'The returned function closes over valor. The first call returns 1 and the second returns 2.' },
    { topic: 'references', prompt: 'Which value will be printed?\nconst original = { pontos: 1 };\nconst copia = original;\ncopia.pontos = 9;\nconsole.log(original.pontos);', options: { A: '1', B: '9', C: 'undefined', D: 'An error' }, explanation: 'copia and original point to the same object; a change through one reference shows in the other.' },
    { topic: 'reduce', prompt: 'What value does this expression return?\n[1, 2, 3].reduce((total, n) => total + n * 2, 0)', options: { A: '6', B: '9', C: '12', D: '14' }, explanation: 'Each value is doubled and summed: 2 + 4 + 6 = 12.' },
    { topic: 'binary search', prompt: 'What is the average complexity of binary search on a sorted list of n items?', options: { A: 'O(1)', B: 'O(log n)', C: 'O(n)', D: 'O(n^2)' }, explanation: 'Each comparison discards about half of the remaining items, giving O(log n).' },
  ],
};

export const DIFFICULTY_LEVELS_EN = [
  { id: 'beginner', label: 'Beginner', topics: 'variables, conditionals, loops, arrays and functions' },
  { id: 'intermediate', label: 'Intermediate', topics: 'array transformation, objects, functions and logic' },
  { id: 'advanced', label: 'Advanced', topics: 'recursion, complexity, closures and references' },
];
