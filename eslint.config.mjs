import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'

export default [
  ...nextCoreWebVitals,
  {
    rules: {
      'react/prop-types': 'off',
      'react/no-unescaped-entities': 'off'
    }
  }
]
