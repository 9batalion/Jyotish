import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';
export default tseslint.config(js.configs.recommended, ...tseslint.configs.recommended, { files: ['**/*.{js,ts,tsx,mjs}'], languageOptions: { globals: { ...globals.browser, ...globals.node } } }, { ignores: ['dist/**', 'node_modules/**', 'coverage/**', 'playwright-report/**'] });
