import { defineConfig } from '@hey-api/openapi-ts'

export default defineConfig({
	input: 'https://cloud.kaneo.app/api/openapi',
	output: 'src/kaneo',
	plugins: ['zod', '@hey-api/sdk'],
})
