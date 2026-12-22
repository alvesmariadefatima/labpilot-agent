[English](README.md) | Português

# LabPilot

LabPilot e um projeto de aprendizagem de programacao em JavaScript. Inclui uma CLI local com quizzes de multipla escolha por nivel, desafios avaliados por testes e skills de apoio a autoria de labs.

## Funcionalidades

- **Quiz de logica:** escolha iniciante, intermediario ou avancado. Cada nivel sorteia cinco perguntas de seu banco, explica as respostas e indica topicos para revisar.
- **Desafios praticos:** `parseDuration` e tres exercicios basicos (`sumNumbers`, `reverseText` e `countVowels`), com starters, solucoes de referencia e testes.
- **Skills de apoio:** instrucoes locais em `.agent/skills/` para autoria de labs, testes, dicas, auditoria, acompanhamento e personalidade do mentor.

A CLI usa perguntas e feedback definidos no projeto; ela nao chama um modelo de IA ou API externa. As respostas e pontuacoes do quiz nao sao salvas entre execucoes.

## Requisitos

- Node.js 20 ou superior.
- PowerShell para os comandos de grading definidos no `package.json`.
- Sem dependencias npm externas.

## Uso

Inicie a interface:

```powershell
npm start
```

No menu, escolha `1` (iniciante), `2` (intermediario), `3` (avancado) ou `0` para sair. Cada quiz apresenta cinco questoes de multipla escolha.

### Executar os testes

| Comando | O que verifica |
| --- | --- |
| `npm run grade:starter` | Testes de `parseDuration` contra `starter/index.js` |
| `npm run grade` | Testes de `parseDuration` contra `solution/index.js` |
| `npm run grade:basics:starter` | Testes dos desafios basicos contra `starter/basics.js` |
| `npm run grade:basics` | Testes dos desafios basicos contra `solution/basics.js` |
| `npm run audit` | Checagens heuristicas de sintaxe, vazamento, enfraquecimento de testes e possiveis segredos |

O grading executa os testes com `node --test`. Em um starter ainda incompleto, espera-se que alguns testes falhem; isso indica trabalho pendente, nao necessariamente falha do runner.

## Skills locais

As skills sao arquivos de instrucao em Markdown; o ambiente de agente precisa carrega-los para que orientem o agente.

| Skill | Responsabilidade |
| --- | --- |
| `labpilot-mentor` | Define o tom do mentor e como orientar respostas, erros e quizzes. |
| `lab-curriculum-architect` | Orienta a criacao da especificacao pedagogica do lab. |
| `starter-scaffolder` | Orienta a criacao do starter sem incluir o gabarito. |
| `test-harness-author` | Orienta a criacao de testes e do runner de grading. |
| `hint-ladder-designer` | Orienta a escrita de dicas graduais sem revelar a solucao. |
| `sandbox-qa-auditor` | Orienta a execucao e o registro de verificacoes. |
| `telemetry-and-checkpoint` | Orienta a atualizacao de estado, plano e registro de falhas. |

## Estrutura atual

```text
.agent/skills/        Instrucoes locais do agente
starter/
  basics.js            Starter dos tres desafios basicos
  index.js             Starter de parseDuration
solution/
  basics.js            Solucao dos desafios basicos
  index.js             Solucao de parseDuration
tests/
  basics.test.mjs      Testes dos desafios basicos
  duration.test.mjs    Testes de parseDuration
  quiz.test.mjs        Testes do banco e da avaliacao do quiz
scripts/
  audit.mjs           Auditoria heuristica
  grade.ps1           Runner de testes para PowerShell
cli.js                Interface de terminal
quiz.js               Perguntas, niveis e avaliacao de respostas
package.json          Comandos npm do projeto
LAB_SPEC.md           Contrato do desafio parseDuration
BASICS_SPEC.md        Contratos dos desafios basicos
hints.md              Dicas do desafio parseDuration
STATE.md              Estado registrado do projeto
PLAN.md               Plano registrado
DECISIONS.md          Decisoes tecnicas
FAILURES.md           Falhas recorrentes registradas
VERIFICATION_LOG.md   Evidencias de verificacao
```

## Limites conhecidos

- Os desafios e quizzes atuais sao de JavaScript; Python e TypeScript ainda nao estao implementados.
- `npm run audit` usa regras heuristicas, nao substitui uma auditoria de seguranca completa, ESLint ou verificacao de tipos.
- No estado atual deste workspace, `starter/index.js` contem uma implementacao completa de `parseDuration`: `npm run grade:starter` passa 10/10, mas `npm run audit` sinaliza `starter leaks solution`. `starter/basics.js` ainda e um scaffold incompleto e seus testes devem falhar ate a implementacao.
- O runner de grading disponivel e `scripts/grade.ps1`; nao existe `scripts/grade.sh`.

Para os resultados mais recentes de execucao, consulte [VERIFICATION_LOG-PT.md](./VERIFICATION_LOG-PT.md).
