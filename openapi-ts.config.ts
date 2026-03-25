import { defineConfig } from '@hey-api/openapi-ts'

export default defineConfig({
	input: process.env.KANEO_API_URL + '/openapi',
	output: 'src/kaneo',
	plugins: ['zod', { name: '@hey-api/sdk', validator: 'zod' }],
})
