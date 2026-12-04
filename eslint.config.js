import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'public/assets', 'tools', 'test-results', 'playwright-report'] },
  ...tseslint.configs.recommended,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  {
    // 模拟界禁 import 渲染/Pixi（两界分离，ADR-0001）
    files: ['src/core/**', 'src/world/**', 'src/characters/**', 'src/poker/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['pixi.js', 'pixi-filters', '**/render/**'], message: '模拟界不得依赖渲染/Pixi。' },
          ],
        },
      ],
    },
  },
);
