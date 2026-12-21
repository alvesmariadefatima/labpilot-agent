import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { DIFFICULTY_LEVELS, isCorrectAnswer, pickQuestions } from './quiz.js';

async function runQuiz(difficulty) {
  const questions = pickQuestions(difficulty.id, 5);
  let score = 0;
  const reviewTopics = new Set();
  console.log(`\nQuiz de logica | Nivel: ${difficulty.label}`);
  console.log(`Temas: ${difficulty.topics}. Cinco perguntas sorteadas; responda com A, B, C ou D.`);

  for (let index = 0; index < questions.length; index++) {
    const question = questions[index];
    console.log(`\nPergunta ${index + 1}/${questions.length} | Topico: ${question.topic}`);
    console.log(question.prompt);
    for (const [letter, option] of Object.entries(question.options)) {
      console.log(`${letter}) ${option}`);
    }

    let answer;
    while (true) {
      const response = await ask('Sua resposta: ');
      if (response === null) {
        console.log('\nQuiz interrompido. Voce pode tentar novamente quando quiser.');
        return false;
      }
      answer = response.trim().toUpperCase();
      if (Object.hasOwn(question.options, answer)) {
        break;
      }
      console.log('Digite A, B, C ou D para responder.');
    }

    if (isCorrectAnswer(question, answer)) {
      score++;
      console.log(`Isso, ${answer} esta correta! ${question.explanation}`);
    } else {
      reviewTopics.add(question.topic);
      console.log(`A resposta correta e ${question.correct}. ${question.explanation}`);
    }
  }

  console.log(`\nResultado: ${score}/${questions.length} respostas corretas.`);
  if (score === questions.length) {
    console.log('Excelente! Voce acompanhou muito bem a logica das cinco questoes.');
  } else if (score >= 4) {
    console.log('Boa evolucao! Releia os comentarios das questoes que errou e siga praticando.');
  } else if (score >= 2) {
    console.log('Voce ja identificou parte da logica. Revise os topicos abaixo e tente outra rodada.');
  } else {
    console.log('Este quiz serve para encontrar o que praticar, nao para julgar. Vamos por partes.');
  }
  if (reviewTopics.size > 0) {
    console.log(`Topicos para revisar: ${[...reviewTopics].join(', ')}.`);
  }
  return true;
}

const terminal = createInterface({ input: stdin, output: stdout });
const answers = terminal[Symbol.asyncIterator]();

async function ask(prompt) {
  stdout.write(prompt);
  const answer = await answers.next();
  return answer.done ? null : answer.value;
}

console.log(String.raw`
     .------.    LabPilot
    /  o  o  \   Seu mentor de programacao
   |    __    |
   |   \__/   |
    \--------/
      /|  |\
     /_|__|_\
`);
console.log('Oi! Escolha um nivel e vamos praticar; errar faz parte do aprendizado.');

try {
  while (true) {
    console.log('\nNiveis disponiveis:');
    DIFFICULTY_LEVELS.forEach((level, index) => {
      console.log(`${index + 1}. ${level.label} - ${level.topics}`);
    });
    console.log('0. Sair');
    const response = await ask('Escolha seu nivel: ');
    if (response === null) {
      console.log('\nAte a proxima! Continue praticando.');
      break;
    }
    const choice = response.trim();
    if (choice === '0') {
      console.log('Ate a proxima! Continue praticando.');
      break;
    }

    const levelIndex = Number(choice) - 1;
    const difficulty = DIFFICULTY_LEVELS[levelIndex];
    if (!difficulty) {
      console.log('Essa opcao nao corresponde a um nivel. Escolha 1, 2, 3 ou 0.');
      continue;
    }

    if (!await runQuiz(difficulty)) {
      break;
    }
  }
} finally {
  terminal.close();
}
