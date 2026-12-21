import { readFileSync, readdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
let bad = 0; const fail = m => { console.error('AUDIT FAIL: ' + m); bad++; };
for (const f of ['cli.js','quiz.js','starter/index.js','solution/index.js','starter/basics.js','solution/basics.js','tests/duration.test.mjs','tests/basics.test.mjs','tests/quiz.test.mjs','scripts/audit.mjs']) {
  try { execSync(`node --check ${f}`, {stdio:'pipe'}); } catch { fail('syntax ' + f); }
}
const starter = readFileSync('starter/index.js','utf8');
if (/86400|3600|RangeError\(/.test(starter)) fail('starter leaks solution');
const hints = readFileSync('hints.md','utf8');
if (/86400|3600|new Set|\.exec\(/.test(hints)) fail('hints leak solution');
for (const f of ['tests/duration.test.mjs','tests/basics.test.mjs','tests/quiz.test.mjs']) {
  for (const t of readFileSync(f,'utf8').split('\n')) if (/\.skip|setTimeout|\.only/.test(t)) fail('test weakening: ' + t);
}
const secret = /(api[_-]?key|secret|token|password)\s*[:=]\s*['"][^'"]{8,}/i;
function walk(d){ for (const e of readdirSync(d,{withFileTypes:true})) { if (['.git','node_modules'].includes(e.name)) continue; const p = d+'/'+e.name; if (e.isDirectory()) walk(p); else if (secret.test(readFileSync(p,'utf8'))) fail('secret in ' + p); } }
walk('.');
console.log(bad ? 'audit: FAIL' : 'audit: OK'); process.exit(bad ? 1 : 0);
