import { defineConfig } from 'eslint/config'
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import prettier from 'eslint-config-prettier/flat'

export default defineConfig([
  ...nextCoreWebVitals,
  prettier,
  {
    rules: {
      // Added by eslint-plugin-react-hooks 7 (via eslint-config-next 16). The
      // codebase did not have this rule before; enabling it would force
      // behavioural refactors of the effects, which is out of scope for an upgrade.
      'react-hooks/set-state-in-effect': 'off',
    },
  },
])
