const jhaConfig = require('eslint-config-jha-react-node/node');

module.exports = [
  {
    ignores: [
      'tmp/',
      'dist/',
      '**/.claude/worktrees/',
      // Declarations for ESLint itself, in no tsconfig that includes scripts/
      'scripts/script-globals.d.ts',
      // The sample, kept as one exact line. It reads `input` without a type.
      'src/hello.ts',
    ],
  },
  ...jhaConfig,

  // The scripts in src/ are function bodies: the app wraps each file in
  // `function (input, inputText) {…}`, so a top-level `return` is right there.
  {
    files: ['src/**/*.ts'],
    rules: {
      // The `returns` check looks for the function around each `return` and
      // crashes ESLint when there is none. The rest of the rule stays on.
      '@typescript-eslint/no-misused-promises': [
        'error',
        {checksVoidReturn: {returns: false}},
      ],
    },
  },
  {
    files: ['src/**/*.js', 'src/**/*.cjs', 'src/**/*.mjs'],
    languageOptions: {
      globals: {input: 'readonly', inputText: 'readonly'},
      // Allows a top-level `return`
      sourceType: 'commonjs',
    },
  },
];
