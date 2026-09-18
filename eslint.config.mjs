// @ts-check

import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig({
    files: ['**/*.{js,ts}'],

    extends: [js.configs.recommended, tseslint.configs.recommendedTypeChecked],

    ignores: [
        'node_modules/**',
        'dist/**',
        'eslint.config.mjs',
        'jest.config.js',
    ],

    languageOptions: {
        parserOptions: {
            projectService: true,
            tsconfigRootDir: import.meta.dirname,
        },
    },
    rules: {
        // 'no-console': 'error',
        // 'dot-notation': 'error',
        '@typescript-eslint/no-misused-promises': 'off',
    },
})
