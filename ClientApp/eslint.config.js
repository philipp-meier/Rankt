import js from '@eslint/js';
import { globalIgnores } from 'eslint/config';
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting';
import { vueTsConfigs, withVueTs } from '@vue/eslint-config-typescript';
import pluginVue from 'eslint-plugin-vue';

export default withVueTs(
  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),
  { files: ['**/*.{vue,js,jsx,cjs,mjs,ts,tsx,cts,mts}'] },
  js.configs.recommended,
  pluginVue.configs['flat/essential'],
  vueTsConfigs.base,
  {
    // Undefined identifiers are already reported by vue-tsc, which knows the DOM globals.
    files: ['**/*.{vue,ts,tsx,mts,cts}'],
    rules: { 'no-undef': 'off' }
  },
  skipFormatting
);
