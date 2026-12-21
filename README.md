# LabPilot
Agente de autoria de labs; lab inicial: parseDuration (JS).

## Uso
- Starter (deve falhar): `npm run grade:starter`
- Solution (deve passar): `npm run grade`
- Auditoria: `npm run audit`

Requer Node 20+ e PowerShell. Sem dependencias.

## Verificacao
Starter 0/10 (exit 1); solution 10/10 (exit 0); audit OK. Detalhes em VERIFICATION_LOG.md.

## Pendencias / riscos
- Sem eslint/tsc reais (offline); audit.mjs e substituto parcial.
- Sem grade.sh (so PowerShell).
- Variante Python e TypeScript nao implementadas.
- Auditoria de vazamento e heuristica por regex.
