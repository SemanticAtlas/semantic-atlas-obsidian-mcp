import { readFile, writeFile } from 'node:fs/promises';
const readme = await readFile('README.md', 'utf8');
const architecture = await readFile('docs/ARCHITECTURE.md', 'utf8');
await writeFile('llms.txt', '# Semantic Atlas MCP\n\nOptional desktop-only MCP companion for Semantic Atlas.\n\n- [README](README.md)\n- [Architecture and compatibility](docs/ARCHITECTURE.md)\n');
await writeFile('llms-full.txt', `${readme}\n\n${architecture}`);
