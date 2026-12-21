# DECISIONS
- Plain JS + node:test (Node 20, no dependencies/network). Lint/typecheck via scripts/audit.mjs (node --check + rules) because eslint/tsc require network.
- Grader target chosen via LAB_TARGET (starter|solution).
