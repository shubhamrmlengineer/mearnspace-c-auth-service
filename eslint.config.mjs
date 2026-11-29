// @ts-check

import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'
import globals from 'globals'

export default defineConfig(
    {
        ignores: ['dist/**', 'coverage/**', 'node_modules/**'],
    },

    // JavaScript files
    {
        files: ['**/*.mjs', '**/*.js'],
        extends: [js.configs.recommended],
        languageOptions: {
            globals: globals.node,
        },
    },

    // TypeScript files
    {
        files: ['src/**/*.ts', 'tests/**/*.ts'],
        extends: [
            js.configs.recommended,
            ...tseslint.configs.recommendedTypeChecked,
        ],
        languageOptions: {
            globals: globals.node,
            parserOptions: {
                project: './tsconfig.eslint.json',
                tsconfigRootDir: import.meta.dirname,
            },
        },
    },
)