import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { getLevels, isCorrectAnswer, pickQuestions } from './quiz.js';

const MESSAGES = {
  en: {
    banner: 'Your programming mentor',
    welcome: 'Hi! Pick a level and let\'s practice; making mistakes is part of learning.',
    levels: '\nAvailable levels:',
    language: 'Language:',
    exit: '0. Exit',
    choose: 'Choose your level (or EN / PT / ES / FR / DE for language): ',
    bye: 'See you next time! Keep practicing.',
    byeEof: '\nSee you next time! Keep practicing.',
    invalid: 'That option does not match a level. Choose 1, 2, 3, EN, PT, ES, FR, DE or 0.',
    langChanged: 'Language set to English.',
    quizTitle: (label) => `\nLogic quiz | Level: ${label}`,
    quizIntro: (topics) => `Topics: ${topics}. Five random questions; answer with A, B, C or D.`,
    question: (i, n, topic) => `\nQuestion ${i}/${n} | Topic: ${topic}`,
    answerPrompt: 'Your answer: ',
    interrupted: '\nQuiz interrupted. You can try again whenever you like.',
    pickLetter: 'Type A, B, C or D to answer.',
    right: (a, e) => `Yes, ${a} is correct! ${e}`,
    wrong: (c, e) => `The correct answer is ${c}. ${e}`,
    result: (s, n) => `\nResult: ${s}/${n} correct answers.`,
    perfect: 'Excellent! You followed the logic of all five questions very well.',
    good: 'Nice progress! Reread the comments on the questions you missed and keep practicing.',
    some: 'You already grasp part of the logic. Review the topics below and try another round.',
    low: 'This quiz is for finding what to practice, not for judging you. Let\'s take it step by step.',
    review: (t) => `Topics to review: ${t}.`,
  },
  es: {
    banner: 'Tu mentor de programación',
    welcome: '¡Hola! Elige un nivel y practiquemos; equivocarse es parte del aprendizaje.',
    levels: '\nNiveles disponibles:',
    language: 'Idioma:',
    exit: '0. Salir',
    choose: 'Elige tu nivel (o EN / PT / ES / FR / DE para el idioma): ',
    bye: '¡Hasta la próxima! Sigue practicando.',
    byeEof: '\n¡Hasta la próxima! Sigue practicando.',
    invalid: 'Esa opción no corresponde a un nivel. Elige 1, 2, 3, EN, PT, ES, FR, DE o 0.',
    langChanged: 'Idioma cambiado a español.',
    quizTitle: (label) => `\nQuiz de lógica | Nivel: ${label}`,
    quizIntro: (topics) => `Temas: ${topics}. Cinco preguntas al azar; responde con A, B, C o D.`,
    question: (i, n, topic) => `\nPregunta ${i}/${n} | Tema: ${topic}`,
    answerPrompt: 'Tu respuesta: ',
    interrupted: '\nQuiz interrumpido. Puedes intentarlo de nuevo cuando quieras.',
    pickLetter: 'Escribe A, B, C o D para responder.',
    right: (a, e) => `¡Sí, ${a} es correcta! ${e}`,
    wrong: (c, e) => `La respuesta correcta es ${c}. ${e}`,
    result: (s, n) => `\nResultado: ${s}/${n} respuestas correctas.`,
    perfect: '¡Excelente! Seguiste muy bien la lógica de las cinco preguntas.',
    good: '¡Buen progreso! Relee los comentarios de las preguntas que fallaste y sigue practicando.',
    some: 'Ya entiendes parte de la lógica. Repasa los temas de abajo e inténtalo de nuevo.',
    low: 'Este quiz sirve para encontrar qué practicar, no para juzgarte. Vamos paso a paso.',
    review: (t) => `Temas para repasar: ${t}.`,
  },
  fr: {
    banner: 'Votre mentor en programmation',
    welcome: 'Salut ! Choisissez un niveau et pratiquons ; se tromper fait partie de l\'apprentissage.',
    levels: '\nNiveaux disponibles :',
    language: 'Langue :',
    exit: '0. Quitter',
    choose: 'Choisissez votre niveau (ou EN / PT / ES / FR / DE pour la langue) : ',
    bye: 'À la prochaine ! Continuez à pratiquer.',
    byeEof: '\nÀ la prochaine ! Continuez à pratiquer.',
    invalid: 'Cette option ne correspond à aucun niveau. Choisissez 1, 2, 3, EN, PT, ES, FR, DE ou 0.',
    langChanged: 'Langue changée en français.',
    quizTitle: (label) => `\nQuiz de logique | Niveau : ${label}`,
    quizIntro: (topics) => `Thèmes : ${topics}. Cinq questions aléatoires ; répondez par A, B, C ou D.`,
    question: (i, n, topic) => `\nQuestion ${i}/${n} | Thème : ${topic}`,
    answerPrompt: 'Votre réponse : ',
    interrupted: '\nQuiz interrompu. Vous pouvez réessayer quand vous voulez.',
    pickLetter: 'Tapez A, B, C ou D pour répondre.',
    right: (a, e) => `Oui, ${a} est correcte ! ${e}`,
    wrong: (c, e) => `La bonne réponse est ${c}. ${e}`,
    result: (s, n) => `\nRésultat : ${s}/${n} bonnes réponses.`,
    perfect: 'Excellent ! Vous avez très bien suivi la logique des cinq questions.',
    good: 'Beau progrès ! Relisez les commentaires des questions manquées et continuez à pratiquer.',
    some: 'Vous maîtrisez déjà une partie de la logique. Révisez les thèmes ci-dessous et refaites un tour.',
    low: 'Ce quiz sert à trouver quoi pratiquer, pas à vous juger. Allons-y étape par étape.',
    review: (t) => `Thèmes à réviser : ${t}.`,
  },
  de: {
    banner: 'Dein Programmier-Mentor',
    welcome: 'Hallo! Wähle ein Level und lass uns üben; Fehler gehören zum Lernen dazu.',
    levels: '\nVerfügbare Level:',
    language: 'Sprache:',
    exit: '0. Beenden',
    choose: 'Wähle dein Level (oder EN / PT / ES / FR / DE für die Sprache): ',
    bye: 'Bis zum nächsten Mal! Übe weiter.',
    byeEof: '\nBis zum nächsten Mal! Übe weiter.',
    invalid: 'Diese Option entspricht keinem Level. Wähle 1, 2, 3, EN, PT, ES, FR, DE oder 0.',
    langChanged: 'Sprache auf Deutsch eingestellt.',
    quizTitle: (label) => `\nLogik-Quiz | Level: ${label}`,
    quizIntro: (topics) => `Themen: ${topics}. Fünf zufällige Fragen; antworte mit A, B, C oder D.`,
    question: (i, n, topic) => `\nFrage ${i}/${n} | Thema: ${topic}`,
    answerPrompt: 'Deine Antwort: ',
    interrupted: '\nQuiz unterbrochen. Du kannst es jederzeit erneut versuchen.',
    pickLetter: 'Tippe A, B, C oder D, um zu antworten.',
    right: (a, e) => `Ja, ${a} ist richtig! ${e}`,
    wrong: (c, e) => `Die richtige Antwort ist ${c}. ${e}`,
    result: (s, n) => `\nErgebnis: ${s}/${n} richtige Antworten.`,
    perfect: 'Ausgezeichnet! Du hast der Logik aller fünf Fragen sehr gut gefolgt.',
    good: 'Guter Fortschritt! Lies die Kommentare zu den verpassten Fragen noch einmal und übe weiter.',
    some: 'Du verstehst schon einen Teil der Logik. Wiederhole die Themen unten und versuche eine weitere Runde.',
    low: 'Dieses Quiz soll zeigen, was du üben kannst, nicht dich beurteilen. Gehen wir Schritt für Schritt vor.',
    review: (t) => `Zu wiederholende Themen: ${t}.`,
  },
  pt: {
    banner: 'Seu mentor de programacao',
    welcome: 'Oi! Escolha um nivel e vamos praticar; errar faz parte do aprendizado.',
    levels: '\nNiveis disponiveis:',
    language: 'Idioma:',
    exit: '0. Sair',
    choose: 'Escolha seu nivel (ou EN / PT / ES / FR / DE para idioma): ',
    bye: 'Ate a proxima! Continue praticando.',
    byeEof: '\nAte a proxima! Continue praticando.',
    invalid: 'Essa opcao nao corresponde a um nivel. Escolha 1, 2, 3, EN, PT, ES, FR, DE ou 0.',
    langChanged: 'Idioma alterado para Portugues.',
    quizTitle: (label) => `\nQuiz de logica | Nivel: ${label}`,
    quizIntro: (topics) => `Temas: ${topics}. Cinco perguntas sorteadas; responda com A, B, C ou D.`,
    question: (i, n, topic) => `\nPergunta ${i}/${n} | Topico: ${topic}`,
    answerPrompt: 'Sua resposta: ',
    interrupted: '\nQuiz interrompido. Voce pode tentar novamente quando quiser.',
    pickLetter: 'Digite A, B, C ou D para responder.',
    right: (a, e) => `Isso, ${a} esta correta! ${e}`,
    wrong: (c, e) => `A resposta correta e ${c}. ${e}`,
    result: (s, n) => `\nResultado: ${s}/${n} respostas corretas.`,
    perfect: 'Excelente! Voce acompanhou muito bem a logica das cinco questoes.',
    good: 'Boa evolucao! Releia os comentarios das questoes que errou e siga praticando.',
    some: 'Voce ja identificou parte da logica. Revise os topicos abaixo e tente outra rodada.',
    low: 'Este quiz serve para encontrar o que praticar, nao para julgar. Vamos por partes.',
    review: (t) => `Topicos para revisar: ${t}.`,
  },
};

// Default language is English; the menu option "L" toggles to Portuguese.
let lang = 'en';

async function runQuiz(difficulty) {
  const t = MESSAGES[lang];
  const questions = pickQuestions(difficulty.id, 5, Math.random, lang);
  let score = 0;
  const reviewTopics = new Set();
  console.log(t.quizTitle(difficulty.label));
  console.log(t.quizIntro(difficulty.topics));

  for (let index = 0; index < questions.length; index++) {
    const question = questions[index];
    console.log(t.question(index + 1, questions.length, question.topic));
    console.log(question.prompt);
    for (const [letter, option] of Object.entries(question.options)) {
      console.log(`${letter}) ${option}`);
    }

    let answer;
    while (true) {
      const response = await ask(t.answerPrompt);
      if (response === null) {
        console.log(t.interrupted);
        return false;
      }
      answer = response.trim().toUpperCase();
      if (Object.hasOwn(question.options, answer)) {
        break;
      }
      console.log(t.pickLetter);
    }

    if (isCorrectAnswer(question, answer)) {
      score++;
      console.log(t.right(answer, question.explanation));
    } else {
      reviewTopics.add(question.topic);
      console.log(t.wrong(question.correct, question.explanation));
    }
  }

  console.log(t.result(score, questions.length));
  if (score === questions.length) {
    console.log(t.perfect);
  } else if (score >= 4) {
    console.log(t.good);
  } else if (score >= 2) {
    console.log(t.some);
  } else {
    console.log(t.low);
  }
  if (reviewTopics.size > 0) {
    console.log(t.review([...reviewTopics].join(', ')));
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

function banner() {
  console.log(String.raw`
     .------.    LabPilot
    /  o  o  \   ${MESSAGES[lang].banner}
   |    __    |
   |   \__/   |
    \--------/
      /|  |\
     /_|__|_\
`);
}

banner();
console.log(MESSAGES[lang].welcome);

try {
  while (true) {
    const t = MESSAGES[lang];
    const levels = getLevels(lang);
    console.log(t.levels);
    levels.forEach((level, index) => {
      console.log(`${index + 1}. ${level.label} - ${level.topics}`);
    });
    console.log(t.language);
    console.log(`  🇺🇸 EN - English${lang === 'en' ? '  *' : ''}`);
    console.log(`  🇧🇷 PT - Portuguese${lang === 'pt' ? '  *' : ''}`);
    console.log(`  🇪🇸 ES - Español${lang === 'es' ? '  *' : ''}`);
    console.log(`  🇫🇷 FR - Français${lang === 'fr' ? '  *' : ''}`);
    console.log(`  🇩🇪 DE - Deutsch${lang === 'de' ? '  *' : ''}`);
    console.log(t.exit);
    const response = await ask(t.choose);
    if (response === null) {
      console.log(t.byeEof);
      break;
    }
    const choice = response.trim();
    if (choice === '0') {
      console.log(t.bye);
      break;
    }
    const code = choice.toUpperCase();
    if (['EN', 'PT', 'ES', 'FR', 'DE'].includes(code)) {
      lang = code.toLowerCase();
      console.log(MESSAGES[lang].langChanged);
      continue;
    }

    const difficulty = levels[Number(choice) - 1];
    if (!difficulty) {
      console.log(t.invalid);
      continue;
    }

    if (!await runQuiz(difficulty)) {
      break;
    }
  }
} finally {
  terminal.close();
}
