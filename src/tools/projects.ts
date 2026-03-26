import { toolDefinition } from '@tanstack/ai'
import { z } from 'zod'

import { env } from '#/env'
import { listOrganization, listProjects } from '#/kaneo'
import {
	zListOrganizationData,
	zListOrganizationResponse,
	zListProjectsData,
	zListProjectsResponse,
} from '#/kaneo/zod.gen'

const errorSchema = z.object({ error: z.string() })

const listProjectsDef = toolDefinition({
	name: 'list_projects',
	description: 'List Projects',
	inputSchema: zListProjectsData,
	outputSchema: zListProjectsResponse.or(errorSchema),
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

const listWorkspacesDef = toolDefinition({
	name: 'list_workspaces',
	description: 'List Workspaces',
	inputSchema: zListOrganizationData,
	outputSchema: zListOrganizationResponse.or(errorSchema),
})

export const listWorkspacesServer = listWorkspacesDef.server(async () => {
	const { data, error } = await listOrganization({
		auth: env.KANEO_API_TOKEN,
		requestValidator: undefined,
		responseValidator: undefined, // ignore validation: https://github.com/usekaneo/kaneo/issues/1087
	})
	if (error) {
		return { error: 'failed to fetch workspaces' }
	}
	if (!data) {
		return { error: 'no workspaces' }
	}
	return data.map((d) => ({ ...d, logo: d.logo ?? '', metadata: d.metadata ?? '', description: d.description ?? '' }))
})
