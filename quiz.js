import { questionBankEn, DIFFICULTY_LEVELS_EN } from './quiz.en.js';
import { extraBanks, extraLevels } from './quiz.i18n.js';

const questionBank = {
  beginner: [
    {
      topic: 'variaveis',
      prompt: 'Qual valor sera exibido?\nlet pontos = 3;\npontos = pontos + 2;\nconsole.log(pontos);',
      options: { A: '3', B: '5', C: '32', D: 'Um erro' },
      correct: 'B',
      explanation: 'A variavel comeca em 3 e recebe 3 + 2. O novo valor e 5.',
    },
    {
      topic: 'condicionais',
      prompt: "Qual palavra sera exibida?\nconst idade = 16;\nif (idade >= 18) {\n  console.log('adulto');\n} else {\n  console.log('menor');\n}",
      options: { A: 'adulto', B: 'menor', C: '16', D: 'Nada' },
      correct: 'B',
      explanation: 'Como 16 >= 18 e falso, o bloco else e executado.',
    },
    {
      topic: 'lacos',
      prompt: 'Qual sera o valor final de total?\nlet total = 0;\nfor (let i = 1; i <= 3; i++) {\n  total += i;\n}',
      options: { A: '3', B: '5', C: '6', D: '7' },
      correct: 'C',
      explanation: 'O laco soma 1, depois 2 e depois 3: 1 + 2 + 3 = 6.',
    },
    {
      topic: 'arrays',
      prompt: 'Qual valor esta em nomes[1]?\nconst nomes = ["Ana", "Bia", "Caio"];',
      options: { A: 'Ana', B: 'Bia', C: 'Caio', D: 'Nao existe' },
      correct: 'B',
      explanation: 'Os indices comecam em zero: nomes[0] e Ana e nomes[1] e Bia.',
    },
    {
      topic: 'funcoes',
      prompt: 'O que a chamada dobro(4) retorna?\nfunction dobro(numero) {\n  return numero * 2;\n}',
      options: { A: '2', B: '4', C: '6', D: '8' },
      correct: 'D',
      explanation: 'A funcao multiplica o argumento por 2; 4 * 2 = 8.',
    },
    {
      topic: 'operadores logicos',
      prompt: 'Qual e o resultado da expressao?\ntrue && false',
      options: { A: 'true', B: 'false', C: '0', D: 'Um erro' },
      correct: 'B',
      explanation: 'O operador && so resulta em true quando os dois lados sao true.',
    },
    {
      topic: 'resto da divisao',
      prompt: 'Qual valor a expressao 7 % 2 produz?',
      options: { A: '2', B: '3', C: '1', D: '3.5' },
      correct: 'C',
      explanation: 'O operador % retorna o resto. 7 dividido por 2 deixa resto 1.',
    },
    {
      topic: 'lacos',
      prompt: 'Quantas vezes a mensagem e exibida?\nfor (let i = 0; i < 4; i++) {\n  console.log("oi");\n}',
      options: { A: '3', B: '4', C: '5', D: 'Infinitas' },
      correct: 'B',
      explanation: 'i passa por 0, 1, 2 e 3. Sao quatro repeticoes.',
    },
  ],
  intermediate: [
    {
      topic: 'filter e map',
      prompt: 'Qual texto sera exibido?\nconst nums = [1, 2, 3, 4];\nconsole.log(nums.filter(n => n % 2 === 0).map(n => n * 2).join(","));',
      options: { A: '2,4', B: '4,8', C: '2,4,6,8', D: '8' },
      correct: 'B',
      explanation: 'filter mantem 2 e 4; map dobra esses valores, resultando em 4 e 8.',
    },
    {
      topic: 'lacos aninhados',
      prompt: 'Qual e o valor final de total?\nlet total = 0;\nfor (let i = 0; i < 2; i++) {\n  for (let j = 0; j < 3; j++) total++;\n}',
      options: { A: '2', B: '3', C: '5', D: '6' },
      correct: 'D',
      explanation: 'O laco interno executa 3 vezes para cada uma das 2 iteracoes externas: 2 * 3 = 6.',
    },
    {
      topic: 'funcoes e parametros',
      prompt: 'O que retorna chamar saudacao() sem argumento?\nfunction saudacao(nome = "dev") {\n  return `Oi ${nome}`;\n}',
      options: { A: 'Oi', B: 'Oi dev', C: 'dev Oi', D: 'undefined' },
      correct: 'B',
      explanation: 'Como nenhum argumento foi passado, o parametro usa o valor padrao "dev".',
    },
    {
      topic: 'arrays e slice',
      prompt: 'Qual texto sera exibido?\nconst valores = [2, 4, 6, 8];\nconsole.log(valores.slice(1, 3).join(","));',
      options: { A: '2,4', B: '4,6', C: '4,6,8', D: '6,8' },
      correct: 'B',
      explanation: 'slice inclui o indice inicial 1 e para antes do indice final 3: os valores sao 4 e 6.',
    },
    {
      topic: 'objetos',
      prompt: 'Qual valor sera exibido?\nconst conta = { saldo: 10 };\nconta.saldo += 5;\nconsole.log(conta.saldo);',
      options: { A: '5', B: '10', C: '15', D: '105' },
      correct: 'C',
      explanation: 'A propriedade saldo e atualizada somando 5 ao valor inicial 10.',
    },
    {
      topic: 'operadores logicos',
      prompt: 'Qual e o resultado?\nfalse || (true && true)',
      options: { A: 'true', B: 'false', C: 'undefined', D: 'Um erro' },
      correct: 'A',
      explanation: 'Os parenteses avaliam primeiro true && true como true; false || true tambem e true.',
    },
  ],
  advanced: [
    {
      topic: 'recursao',
      prompt: 'Qual valor retorna fatorial(4)?\nfunction fatorial(n) {\n  if (n <= 1) return 1;\n  return n * fatorial(n - 1);\n}',
      options: { A: '10', B: '16', C: '24', D: '4' },
      correct: 'C',
      explanation: 'A recursao calcula 4 * 3 * 2 * 1, que resulta em 24.',
    },
    {
      topic: 'complexidade',
      prompt: 'Qual e a complexidade deste algoritmo em funcao de n?\nfor (let i = 0; i < n; i++) {\n  for (let j = 0; j < n; j++) {\n    console.log(i, j);\n  }\n}',
      options: { A: 'O(1)', B: 'O(log n)', C: 'O(n)', D: 'O(n^2)' },
      correct: 'D',
      explanation: 'Ha n iteracoes internas para cada uma das n iteracoes externas: n * n operacoes.',
    },
    {
      topic: 'closures',
      prompt: 'Qual valor sera exibido?\nfunction criarContador() {\n  let valor = 0;\n  return () => ++valor;\n}\nconst contar = criarContador();\ncontar();\nconsole.log(contar());',
      options: { A: '0', B: '1', C: '2', D: 'Um erro' },
      correct: 'C',
      explanation: 'A funcao retornada fecha sobre valor. A primeira chamada retorna 1 e a segunda retorna 2.',
    },
    {
      topic: 'referencias',
      prompt: 'Qual valor sera exibido?\nconst original = { pontos: 1 };\nconst copia = original;\ncopia.pontos = 9;\nconsole.log(original.pontos);',
      options: { A: '1', B: '9', C: 'undefined', D: 'Um erro' },
      correct: 'B',
      explanation: 'copia e original apontam para o mesmo objeto; alterar por uma referencia aparece na outra.',
    },
    {
      topic: 'reduce',
      prompt: 'Qual valor retorna esta expressao?\n[1, 2, 3].reduce((total, n) => total + n * 2, 0)',
      options: { A: '6', B: '9', C: '12', D: '14' },
      correct: 'C',
      explanation: 'Cada valor e dobrado e somado: 2 + 4 + 6 = 12.',
    },
    {
      topic: 'busca binaria',
      prompt: 'Qual e a complexidade media da busca binaria em uma lista ordenada com n itens?',
      options: { A: 'O(1)', B: 'O(log n)', C: 'O(n)', D: 'O(n^2)' },
      correct: 'B',
      explanation: 'Cada comparacao elimina aproximadamente metade dos itens restantes, resultando em O(log n).',
    },
  ],
};

export const DIFFICULTY_LEVELS = [
  { id: 'beginner', label: 'Iniciante', topics: 'variaveis, condicionais, lacos, arrays e funcoes' },
  { id: 'intermediate', label: 'Intermediario', topics: 'transformacao de arrays, objetos, funcoes e logica' },
  { id: 'advanced', label: 'Avancado', topics: 'recursao, complexidade, closures e referencias' },
];

export function getLevels(lang = 'pt') {
  if (lang === 'en') return DIFFICULTY_LEVELS_EN;
  return extraLevels[lang] ?? DIFFICULTY_LEVELS;
}

function translate(question, translated) {
  return { ...question, topic: translated.topic, prompt: translated.prompt, options: translated.options, explanation: translated.explanation };
}

export function pickQuestions(difficulty, count = 5, random = Math.random, lang = 'pt') {
  const base = questionBank[difficulty];
  const translated = lang === 'en' ? questionBankEn : extraBanks[lang];
  const bank = base && translated ? base.map((q, i) => translate(q, translated[difficulty][i])) : base;
  if (!bank) {
    throw new RangeError(`nivel de dificuldade invalido: ${difficulty}`);
  }
  if (!Number.isInteger(count) || count < 1 || count > bank.length) {
    throw new RangeError(`count deve estar entre 1 e ${bank.length}`);
  }

  const shuffled = [...bank];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled.slice(0, count);
}

export function isCorrectAnswer(question, answer) {
  return typeof answer === 'string' && answer.trim().toUpperCase() === question.correct;
}
