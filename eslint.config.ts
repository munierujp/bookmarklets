import { munieru } from '@munierujp/eslint-config'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist/']),
  ...munieru({ ts: true }),
  {
    files: ['src/**/main.ts'],
    rules: {
      // Bookmarklets are bundled as IIFEs, so entry points use promise handlers.
      'unicorn/prefer-await': 'off',
      'unicorn/prefer-top-level-await': 'off'
    }
  }
])
