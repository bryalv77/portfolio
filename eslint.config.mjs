import nextVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-plugin-prettier/recommended';

const config = [
  ...nextVitals,
  prettier,
  {
    rules: {
      'prettier/prettier': 'off',
      '@next/next/no-img-element': 'off',
      'jsx-a11y/alt-text': 'off',
      'react/display-name': 'off',
      'react-hooks/refs': 'warn',
      'react-hooks/static-components': 'warn',
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/immutability': 'warn',
      'react-hooks/exhaustive-deps': 'off',
      'react/no-unescaped-entities': 'off',
      'react/jsx-max-props-per-line': [
        1,
        { maximum: 2, when: 'multiline' }
      ]
    }
  },
  { ignores: ['.next/**', 'next-env.d.ts', 'public/**'] }
];

export default config;
