// @ts-nocheck
import { defineConfig } from 'orval'
import { fileURLToPath } from 'node:url'

const openApiPath = fileURLToPath(new URL('../openapi/openapi.json', import.meta.url))

export default defineConfig({
  api: {
    input: openApiPath,
    output: {
      mode: 'tags-split',
      target: 'src/shared/api/generated/index.ts',
      schemas: 'src/shared/api/generated/models',
      client: 'react-query',
      mock: {
        type: 'msw',
        useExamples: true,
        delay: 100,
        baseUrl: '/api',
      },
      override: {
        mutator: {
          path: 'src/shared/api/client.ts',
          name: 'customInstance',
        },
      },
    },
  },
})
