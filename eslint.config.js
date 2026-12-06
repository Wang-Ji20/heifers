import { globalIgnores } from 'eslint/config';
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import pluginVue from 'eslint-plugin-vue';
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting';

export default defineConfigWithVueTs(
  { name: 'app/files-to-lint', files: ['**/*.{js,ts,vue}'] },
  globalIgnores(['dist/**', 'coverage/**', 'auto-imports.d.ts', 'components.d.ts']),
  pluginVue.configs['flat/recommended'],
  vueTsConfigs.recommended,
  skipFormatting
);
