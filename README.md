English | [Português](README-PT.md)

# LabPilot

LabPilot is a JavaScript programming learning project. It includes a local CLI with multiple-choice quizzes per level, challenges graded by tests, and skills that support lab authoring.

## Features

- **Logic quiz:** choose beginner, intermediate or advanced. Each level draws five questions from its bank, explains the answers and suggests topics to review.
- **Hands-on challenges:** `parseDuration` and three basic exercises (`sumNumbers`, `reverseText` and `countVowels`), with starters, reference solutions and tests.
- **Support skills:** local instructions in `.agent/skills/` for lab authoring, tests, hints, auditing, tracking and mentor personality.

The CLI uses questions and feedback defined in the project; it does not call an AI model or external API. Quiz answers and scores are not saved between runs.

## Requirements

- Node.js 20 or higher.
- PowerShell for the grading commands defined in `package.json`.
- No external npm dependencies.

## Usage

Start the interface:

```powershell
npm start
```

In the menu, choose `1` (beginner), `2` (intermediate), `3` (advanced) or `0` to exit. Each quiz presents five multiple-choice questions.

### Running the tests

| Command | What it checks |
| --- | --- |
| `npm run grade:starter` | `parseDuration` tests against `starter/index.js` |
| `npm run grade` | `parseDuration` tests against `solution/index.js` |
| `npm run grade:basics:starter` | Basic challenge tests against `starter/basics.js` |
| `npm run grade:basics` | Basic challenge tests against `solution/basics.js` |
| `npm run audit` | Heuristic checks for syntax, leakage, test weakening and possible secrets |

Grading runs the tests with `node --test`. With an incomplete starter, some tests are expected to fail; this indicates pending work, not necessarily a runner failure.

## Local skills

Skills are instruction files in Markdown; the agent environment must load them for them to guide the agent.

| Skill | Responsibility |
| --- | --- |
| `labpilot-mentor` | Defines the mentor's tone and how to guide answers, errors and quizzes. |
| `lab-curriculum-architect` | Guides creation of the lab's pedagogical specification. |
| `starter-scaffolder` | Guides creation of the starter without including the answer key. |
| `test-harness-author` | Guides creation of tests and the grading runner. |
| `hint-ladder-designer` | Guides writing graduated hints without revealing the solution. |
| `sandbox-qa-auditor` | Guides running and recording verifications. |
| `telemetry-and-checkpoint` | Guides updating state, plan and failure log. |

## Current structure

```text
.agent/skills/        Local agent instructions
starter/
  basics.js            Starter for the three basic challenges
  index.js             Starter for parseDuration
solution/
  basics.js            Solution for the basic challenges
  index.js             Solution for parseDuration
tests/
  basics.test.mjs      Basic challenge tests
  duration.test.mjs    parseDuration tests
  quiz.test.mjs        Quiz bank and grading tests
scripts/
  audit.mjs           Heuristic audit
  grade.ps1           Test runner for PowerShell
cli.js                Terminal interface
quiz.js               Questions, levels and answer grading
package.json          Project npm commands
LAB_SPEC-EN.md        parseDuration challenge contract
BASICS_SPEC-EN.md     Basic challenge contracts
hints-EN.md           parseDuration hints
STATE-EN.md           Recorded project state
PLAN-EN.md            Recorded plan
DECISIONS-EN.md       Technical decisions
FAILURES-EN.md        Recorded recurring failures
VERIFICATION_LOG-EN.md  Verification evidence
```

## Known limitations

- Current challenges and quizzes are JavaScript; Python and TypeScript are not yet implemented.
- `npm run audit` uses heuristic rules; it does not replace a full security audit, ESLint or type checking.
- In the current state of this workspace, `starter/index.js` contains a full `parseDuration` implementation: `npm run grade:starter` passes 10/10, but `npm run audit` flags `starter leaks solution`. `starter/basics.js` is still an incomplete scaffold and its tests should fail until implemented.
- The available grading runner is `scripts/grade.ps1`; there is no `scripts/grade.sh`.

For the latest run results, see [VERIFICATION_LOG-EN.md](./VERIFICATION_LOG-EN.md).
