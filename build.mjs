import { build } from 'esbuild';
import { builtinModules } from 'node:module';
await build({ entryPoints: ['src/main.ts'], bundle: true, platform: 'node', format: 'cjs', target: 'es2021', outfile: 'main.js', external: ['obsidian', 'electron', ...builtinModules, ...builtinModules.map((name) => `node:${name}`)], minify: true, legalComments: 'eof' });
