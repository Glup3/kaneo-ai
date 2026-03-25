import { createEnv } from '@t3-oss/env-core'
import { z } from 'zod'

export const env = createEnv({
	server: {
		SERVER_URL: z.url().optional(),
		KANEO_API_TOKEN: z.string(),
		KANEO_API_URL: z.string(),
		ANTHROPIC_API_KEY: z.string(),
		ANTHROPIC_API_URL: z.string(),
	},

	/**
	 * The prefix that client-side variables must have. This is enforced both at
	 * a type-level and at runtime.
	 */
	clientPrefix: 'VITE_',

	client: {
		VITE_APP_TITLE: z.string().min(1).optional(),
	},

	runtimeEnvStrict: {
		ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
		ANTHROPIC_API_URL: process.env.ANTHROPIC_API_URL,
		KANEO_API_TOKEN: process.env.KANEO_API_TOKEN,
		KANEO_API_URL: process.env.KANEO_API_URL,
		SERVER_URL: process.env.SERVER_URL,
		VITE_APP_TITLE: import.meta.env.VITE_APP_TITLE,
	},

	/**
	 * By default, this library will feed the environment variables directly to
	 * the Zod validator.
	 *
	 * This means that if you have an empty string for a value that is supposed
	 * to be a number (e.g. `PORT=` in a ".env" file), Zod will incorrectly flag
	 * it as a type mismatch violation. Additionally, if you have an empty string
	 * for a value that is supposed to be a string with a default value (e.g.
	 * `DOMAIN=` in an ".env" file), the default value will never be applied.
	 *
	 * In order to solve these issues, we recommend that all new projects
	 * explicitly specify this option as true.
	 */
	emptyStringAsUndefined: true,
})
