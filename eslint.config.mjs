import obsidianmd from 'eslint-plugin-obsidianmd';
import globals from 'globals';
import { globalIgnores, defineConfig } from 'eslint/config';

export default defineConfig(
	globalIgnores(['node_modules', 'main.js', 'build.mjs', 'scripts', 'docs']),
	{ languageOptions: { globals: { ...globals.browser, ...globals.node }, parserOptions: { projectService: { allowDefaultProject: ['eslint.config.mjs', 'manifest.json'] }, tsconfigRootDir: decodeURIComponent(new URL('.', import.meta.url).pathname), extraFileExtensions: ['.json'] } } },
	...obsidianmd.configs.recommendedWithLocalesEn,
	{ files: ['src/**/*.ts'], rules: { 'obsidianmd/no-nodejs-modules': 'off' } }, // Manifest is desktop-only.
	{ files: ['tests/**/*.ts'], rules: { 'no-restricted-globals': 'off' } },
);
