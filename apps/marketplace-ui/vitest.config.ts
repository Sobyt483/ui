import { angularTestConfig } from '../../vitest.shared.ts';
import { mergeConfig } from 'vitest/config';

export default mergeConfig(angularTestConfig, {
  test: {
    coverage: {
      thresholds: { statements: 71, branches: 75, functions: 78, lines: 73 },
      exclude: ['**/*.po.ts'],
    },
    server: {
      deps: {
        inline: ['@luigi-project/client'],
      },
    },
  },
});
