import { defineConfig } from '@kubb/core'
import { pluginOas } from '@kubb/plugin-oas'
import { pluginTs } from '@kubb/plugin-ts'
import { pluginZod } from '@kubb/plugin-zod'
import { pluginReactQuery } from '@kubb/plugin-react-query'

export default defineConfig({
  root: '.',
  input: {
    path: './api-docs.json'
  },
  output: {
    path: './src/generated',
    clean: true,
    barrelType: 'named'
  },
  hooks: {
    done: ['bun run biome format --write ./src/generated']
  },
  plugins: [
    // Parse OpenAPI specification
    pluginOas({
      serverIndex: 0, // Uses http://localhost:8080
      validate: true,
      generators: []
    }),

    // Generate TypeScript types
    pluginTs({
      output: {
        path: 'types'
      },
      enumType: 'asConst',
      syntaxType: 'type',
      oasType: 'infer'
    }),

    // Generate Zod schemas for validation
    pluginZod({
      output: {
        path: 'schemas'
      },
      typed: true,
      dateType: 'date',
      unknownType: 'unknown',
      importPath: 'zod'
    }),

    // Generate React Query hooks
    pluginReactQuery({
      output: {
        path: 'hooks'
      },
      group: {
        type: 'tag',
        name: ({ group }) => `${group}`
      },
      client: {
        importPath: '@/lib/axios',
        dataReturnType: 'data'
      },
      query: {
        methods: ['get'],
        importPath: '@tanstack/react-query'
      },
      mutation: {
        methods: ['post', 'put', 'patch', 'delete'],
        importPath: '@tanstack/react-query'
      },
      paramsType: 'inline',
      pathParamsType: 'object',
      suspense: {}
    })
  ]
})
