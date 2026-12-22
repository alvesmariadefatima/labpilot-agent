// Spanish, French and German translations, index-aligned with the Portuguese bank in quiz.js.
// Code snippets and options are shared; only prose (topic, lead sentence, explanation) is translated.
const CODE = [
  'let pontos = 3;\npontos = pontos + 2;\nconsole.log(pontos);',
  "const idade = 16;\nif (idade >= 18) {\n  console.log('adulto');\n} else {\n  console.log('menor');\n}",
  'let total = 0;\nfor (let i = 1; i <= 3; i++) {\n  total += i;\n}',
  'const nomes = ["Ana", "Bia", "Caio"];',
  'function dobro(numero) {\n  return numero * 2;\n}',
  'true && false',
  '',
  'for (let i = 0; i < 4; i++) {\n  console.log("oi");\n}',
  'const nums = [1, 2, 3, 4];\nconsole.log(nums.filter(n => n % 2 === 0).map(n => n * 2).join(","));',
  'let total = 0;\nfor (let i = 0; i < 2; i++) {\n  for (let j = 0; j < 3; j++) total++;\n}',
  'function saudacao(nome = "dev") {\n  return `Oi ${nome}`;\n}',
  'const valores = [2, 4, 6, 8];\nconsole.log(valores.slice(1, 3).join(","));',
  'const conta = { saldo: 10 };\nconta.saldo += 5;\nconsole.log(conta.saldo);',
  'false || (true && true)',
  'function fatorial(n) {\n  if (n <= 1) return 1;\n  return n * fatorial(n - 1);\n}',
  'for (let i = 0; i < n; i++) {\n  for (let j = 0; j < n; j++) {\n    console.log(i, j);\n  }\n}',
  'function criarContador() {\n  let valor = 0;\n  return () => ++valor;\n}\nconst contar = criarContador();\ncontar();\nconsole.log(contar());',
  'const original = { pontos: 1 };\nconst copia = original;\ncopia.pontos = 9;\nconsole.log(original.pontos);',
  '[1, 2, 3].reduce((total, n) => total + n * 2, 0)',
  '',
];

// [A, B, C, D] with placeholders: $E = error, $N = nothing, $X = does not exist, $I = infinitely
const OPTS = [
  ['3', '5', '32', '$E'], ['adulto', 'menor', '16', '$N'], ['3', '5', '6', '7'], ['Ana', 'Bia', 'Caio', '$X'],
  ['2', '4', '6', '8'], ['true', 'false', '0', '$E'], ['2', '3', '1', '3.5'], ['3', '4', '5', '$I'],
  ['2,4', '4,8', '2,4,6,8', '8'], ['2', '3', '5', '6'], ['Oi', 'Oi dev', 'dev Oi', 'undefined'],
  ['2,4', '4,6', '4,6,8', '6,8'], ['5', '10', '15', '105'], ['true', 'false', 'undefined', '$E'],
  ['10', '16', '24', '4'], ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'], ['0', '1', '2', '$E'],
  ['1', '9', 'undefined', '$E'], ['6', '9', '12', '14'], ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
];

const LANGS = {
  es: {
    words: { $E: 'Un error', $N: 'Nada', $X: 'No existe', $I: 'Infinitas' },
    levels: [
      { id: 'beginner', label: 'Principiante', topics: 'variables, condicionales, bucles, arrays y funciones' },
      { id: 'intermediate', label: 'Intermedio', topics: 'transformación de arrays, objetos, funciones y lógica' },
      { id: 'advanced', label: 'Avanzado', topics: 'recursión, complejidad, closures y referencias' },
    ],
    q: [
      ['variables', '¿Qué valor se mostrará?', 'La variable empieza en 3 y recibe 3 + 2. El nuevo valor es 5.'],
      ['condicionales', '¿Qué palabra se mostrará?', 'Como 16 >= 18 es falso, se ejecuta el bloque else.'],
      ['bucles', '¿Cuál será el valor final de total?', 'El bucle suma 1, luego 2 y luego 3: 1 + 2 + 3 = 6.'],
      ['arrays', '¿Qué valor está en nomes[1]?', 'Los índices empiezan en cero: nomes[0] es Ana y nomes[1] es Bia.'],
      ['funciones', '¿Qué devuelve la llamada dobro(4)?', 'La función multiplica el argumento por 2; 4 * 2 = 8.'],
      ['operadores lógicos', '¿Cuál es el resultado de la expresión?', 'El operador && solo es verdadero cuando ambos lados son verdaderos.'],
      ['resto', '¿Qué valor produce la expresión 7 % 2?', 'El operador % devuelve el resto. 7 dividido entre 2 deja resto 1.'],
      ['bucles', '¿Cuántas veces se muestra el mensaje?', 'i recorre 0, 1, 2 y 3. Son cuatro repeticiones.'],
      ['filter y map', '¿Qué texto se mostrará?', 'filter conserva 2 y 4; map los duplica, dando 4 y 8.'],
      ['bucles anidados', '¿Cuál es el valor final de total?', 'El bucle interno se ejecuta 3 veces por cada una de las 2 iteraciones externas: 2 * 3 = 6.'],
      ['funciones y parámetros', '¿Qué devuelve llamar a saudacao() sin argumento?', 'Como no se pasó argumento, el parámetro usa el valor por defecto "dev".'],
      ['arrays y slice', '¿Qué texto se mostrará?', 'slice incluye el índice inicial 1 y se detiene antes del final 3: los valores son 4 y 6.'],
      ['objetos', '¿Qué valor se mostrará?', 'La propiedad saldo se actualiza sumando 5 al valor inicial 10.'],
      ['operadores lógicos', '¿Cuál es el resultado?', 'Los paréntesis evalúan primero true && true como true; false || true también es true.'],
      ['recursión', '¿Qué valor devuelve fatorial(4)?', 'La recursión calcula 4 * 3 * 2 * 1, que es 24.'],
      ['complejidad', '¿Cuál es la complejidad de este algoritmo en función de n?', 'Hay n iteraciones internas por cada una de las n externas: n * n operaciones.'],
      ['closures', '¿Qué valor se mostrará?', 'La función devuelta captura valor. La primera llamada devuelve 1 y la segunda 2.'],
      ['referencias', '¿Qué valor se mostrará?', 'copia y original apuntan al mismo objeto; un cambio por una referencia se ve en la otra.'],
      ['reduce', '¿Qué valor devuelve esta expresión?', 'Cada valor se duplica y se suma: 2 + 4 + 6 = 12.'],
      ['búsqueda binaria', '¿Cuál es la complejidad media de la búsqueda binaria en una lista ordenada de n elementos?', 'Cada comparación descarta aproximadamente la mitad de los elementos restantes, resultando en O(log n).'],
    ],
  },
  fr: {
    words: { $E: 'Une erreur', $N: 'Rien', $X: "N'existe pas", $I: 'Infiniment' },
    levels: [
      { id: 'beginner', label: 'Débutant', topics: 'variables, conditions, boucles, tableaux et fonctions' },
      { id: 'intermediate', label: 'Intermédiaire', topics: 'transformation de tableaux, objets, fonctions et logique' },
      { id: 'advanced', label: 'Avancé', topics: 'récursivité, complexité, closures et références' },
    ],
    q: [
      ['variables', 'Quelle valeur sera affichée ?', 'La variable commence à 3 et reçoit 3 + 2. La nouvelle valeur est 5.'],
      ['conditions', 'Quel mot sera affiché ?', 'Comme 16 >= 18 est faux, le bloc else est exécuté.'],
      ['boucles', 'Quelle sera la valeur finale de total ?', 'La boucle additionne 1, puis 2, puis 3 : 1 + 2 + 3 = 6.'],
      ['tableaux', 'Quelle valeur se trouve dans nomes[1] ?', 'Les indices commencent à zéro : nomes[0] est Ana et nomes[1] est Bia.'],
      ['fonctions', "Que retourne l'appel dobro(4) ?", "La fonction multiplie l'argument par 2 ; 4 * 2 = 8."],
      ['opérateurs logiques', "Quel est le résultat de l'expression ?", "L'opérateur && n'est vrai que lorsque les deux côtés sont vrais."],
      ['reste', "Quelle valeur produit l'expression 7 % 2 ?", "L'opérateur % retourne le reste. 7 divisé par 2 laisse un reste de 1."],
      ['boucles', 'Combien de fois le message est-il affiché ?', 'i prend les valeurs 0, 1, 2 et 3. Cela fait quatre répétitions.'],
      ['filter et map', 'Quel texte sera affiché ?', 'filter garde 2 et 4 ; map les double, ce qui donne 4 et 8.'],
      ['boucles imbriquées', 'Quelle est la valeur finale de total ?', "La boucle interne s'exécute 3 fois pour chacune des 2 itérations externes : 2 * 3 = 6."],
      ['fonctions et paramètres', 'Que retourne saudacao() appelée sans argument ?', 'Aucun argument n\'ayant été passé, le paramètre utilise la valeur par défaut "dev".'],
      ['tableaux et slice', 'Quel texte sera affiché ?', "slice inclut l'indice de début 1 et s'arrête avant l'indice de fin 3 : les valeurs sont 4 et 6."],
      ['objets', 'Quelle valeur sera affichée ?', 'La propriété saldo est mise à jour en ajoutant 5 à la valeur initiale 10.'],
      ['opérateurs logiques', 'Quel est le résultat ?', "Les parenthèses évaluent d'abord true && true, soit true ; false || true vaut aussi true."],
      ['récursivité', 'Quelle valeur retourne fatorial(4) ?', 'La récursivité calcule 4 * 3 * 2 * 1, soit 24.'],
      ['complexité', 'Quelle est la complexité de cet algorithme en fonction de n ?', 'Il y a n itérations internes pour chacune des n itérations externes : n * n opérations.'],
      ['closures', 'Quelle valeur sera affichée ?', 'La fonction retournée capture valor. Le premier appel retourne 1 et le second 2.'],
      ['références', 'Quelle valeur sera affichée ?', "copia et original pointent vers le même objet ; une modification via une référence est visible via l'autre."],
      ['reduce', 'Quelle valeur cette expression retourne-t-elle ?', 'Chaque valeur est doublée puis additionnée : 2 + 4 + 6 = 12.'],
      ['recherche binaire', "Quelle est la complexité moyenne de la recherche binaire dans une liste triée de n éléments ?", 'Chaque comparaison élimine environ la moitié des éléments restants, ce qui donne O(log n).'],
    ],
  },
  de: {
    words: { $E: 'Ein Fehler', $N: 'Nichts', $X: 'Existiert nicht', $I: 'Unendlich oft' },
    levels: [
      { id: 'beginner', label: 'Anfänger', topics: 'Variablen, Bedingungen, Schleifen, Arrays und Funktionen' },
      { id: 'intermediate', label: 'Fortgeschritten', topics: 'Array-Transformation, Objekte, Funktionen und Logik' },
      { id: 'advanced', label: 'Experte', topics: 'Rekursion, Komplexität, Closures und Referenzen' },
    ],
    q: [
      ['Variablen', 'Welcher Wert wird ausgegeben?', 'Die Variable beginnt bei 3 und erhält 3 + 2. Der neue Wert ist 5.'],
      ['Bedingungen', 'Welches Wort wird ausgegeben?', 'Da 16 >= 18 falsch ist, wird der else-Block ausgeführt.'],
      ['Schleifen', 'Was ist der Endwert von total?', 'Die Schleife addiert 1, dann 2, dann 3: 1 + 2 + 3 = 6.'],
      ['Arrays', 'Welcher Wert steht in nomes[1]?', 'Indizes beginnen bei null: nomes[0] ist Ana und nomes[1] ist Bia.'],
      ['Funktionen', 'Was gibt der Aufruf dobro(4) zurück?', 'Die Funktion multipliziert das Argument mit 2; 4 * 2 = 8.'],
      ['logische Operatoren', 'Was ist das Ergebnis des Ausdrucks?', 'Der Operator && ist nur wahr, wenn beide Seiten wahr sind.'],
      ['Rest', 'Welchen Wert liefert der Ausdruck 7 % 2?', 'Der Operator % liefert den Rest. 7 geteilt durch 2 ergibt den Rest 1.'],
      ['Schleifen', 'Wie oft wird die Nachricht ausgegeben?', 'i durchläuft 0, 1, 2 und 3. Das sind vier Wiederholungen.'],
      ['filter und map', 'Welcher Text wird ausgegeben?', 'filter behält 2 und 4; map verdoppelt sie, ergibt 4 und 8.'],
      ['verschachtelte Schleifen', 'Was ist der Endwert von total?', 'Die innere Schleife läuft bei jedem der 2 äußeren Durchläufe 3-mal: 2 * 3 = 6.'],
      ['Funktionen und Parameter', 'Was gibt saudacao() ohne Argument zurück?', 'Da kein Argument übergeben wurde, verwendet der Parameter den Standardwert "dev".'],
      ['Arrays und slice', 'Welcher Text wird ausgegeben?', 'slice schließt den Startindex 1 ein und endet vor dem Endindex 3: die Werte sind 4 und 6.'],
      ['Objekte', 'Welcher Wert wird ausgegeben?', 'Die Eigenschaft saldo wird aktualisiert, indem 5 zum Anfangswert 10 addiert wird.'],
      ['logische Operatoren', 'Was ist das Ergebnis?', 'Die Klammern werten zuerst true && true als true aus; false || true ist ebenfalls true.'],
      ['Rekursion', 'Welchen Wert gibt fatorial(4) zurück?', 'Die Rekursion berechnet 4 * 3 * 2 * 1, also 24.'],
      ['Komplexität', 'Wie komplex ist dieser Algorithmus in Abhängigkeit von n?', 'Es gibt n innere Durchläufe für jeden der n äußeren: n * n Operationen.'],
      ['Closures', 'Welcher Wert wird ausgegeben?', 'Die zurückgegebene Funktion schließt valor ein. Der erste Aufruf gibt 1 zurück, der zweite 2.'],
      ['Referenzen', 'Welcher Wert wird ausgegeben?', 'copia und original zeigen auf dasselbe Objekt; eine Änderung über eine Referenz ist auch über die andere sichtbar.'],
      ['reduce', 'Welchen Wert gibt dieser Ausdruck zurück?', 'Jeder Wert wird verdoppelt und summiert: 2 + 4 + 6 = 12.'],
      ['binäre Suche', 'Was ist die durchschnittliche Komplexität der binären Suche in einer sortierten Liste mit n Einträgen?', 'Jeder Vergleich verwirft etwa die Hälfte der verbleibenden Einträge, das ergibt O(log n).'],
    ],
  },
};

// Positions of each question inside the per-level banks of quiz.js (8 / 6 / 6).
const RANGES = { beginner: [0, 8], intermediate: [8, 14], advanced: [14, 20] };

function build(lang) {
  const { words, q } = LANGS[lang];
  const bank = {};
  for (const [level, [from, to]] of Object.entries(RANGES)) {
    bank[level] = q.slice(from, to).map(([topic, lead, explanation], k) => {
      const i = from + k;
      const [A, B, C, D] = OPTS[i].map((o) => words[o] ?? o);
      return { topic, prompt: CODE[i] ? `${lead}\n${CODE[i]}` : lead, options: { A, B, C, D }, explanation };
    });
  }
  return bank;
}

export const extraBanks = Object.fromEntries(Object.keys(LANGS).map((l) => [l, build(l)]));
export const extraLevels = Object.fromEntries(Object.entries(LANGS).map(([l, v]) => [l, v.levels]));
