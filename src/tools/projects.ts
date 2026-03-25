import { toolDefinition } from '@tanstack/ai'
import { z } from 'zod'

import { env } from '#/env'
import { listProjects } from '#/kaneo'
import { client } from '#/kaneo/client.gen'
import { zListProjectsData, zListProjectsResponse } from '#/kaneo/zod.gen'

client.setConfig({
	baseUrl: env.KANEO_API_URL,
})

const listProjectsDef = toolDefinition({
	name: 'list_projects',
	description: 'List Projects',
	inputSchema: zListProjectsData,
	outputSchema: zListProjectsResponse.or(z.object({ error: z.string() })),
})

export const listProjectsServer = listProjectsDef.server(async ({ query }) => {
	const { data, error } = await listProjects({ query, auth: env.KANEO_API_TOKEN })
	if (error) {
		return { error: 'failed to fetch projects' }
	}
	if (!data) {
		return { error: 'no projects' }
	}
	return data
})
