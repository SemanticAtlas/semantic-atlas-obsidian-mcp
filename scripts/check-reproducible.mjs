import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
const before = hash(await readFile('main.js'));
execFileSync(process.execPath, ['build.mjs'], { stdio: 'inherit' });
const after = hash(await readFile('main.js'));
if (before !== after) throw new Error('Non-reproducible companion bundle');
console.log(`main.js sha256: ${after}`);
