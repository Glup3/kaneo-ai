import { toolDefinition } from '@tanstack/ai'
import { z } from 'zod'

import { env } from '#/env'
import {
	createProject,
	deleteProject,
	getProject,
	listOrganization,
	listProjects,
	updateProject,
} from '#/kaneo'
import {
	zCreateProjectData,
	zCreateProjectResponse,
	zDeleteProjectData,
	zDeleteProjectResponse,
	zGetProjectData,
	zGetProjectResponse,
	zListOrganizationData,
	zListOrganizationResponse,
	zListProjectsData,
	zListProjectsResponse,
	zUpdateProjectData,
	zUpdateProjectResponse,
} from '#/kaneo/zod.gen'

const errorSchema = z.object({ error: z.string() })

const listProjectsDef = toolDefinition({
	name: 'list_projects',
	description: 'List all projects in a workspace',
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

const getProjectDef = toolDefinition({
	name: 'get_project',
	description: 'Get a specific project by ID',
	inputSchema: zGetProjectData,
	outputSchema: zGetProjectResponse.or(errorSchema),
	metadata: { lazy: true },
})

export const getProjectServer = getProjectDef.server(async ({ path, query }) => {
	const { data, error } = await getProject({ path, query, auth: env.KANEO_API_TOKEN })
	if (error) {
		return { error: 'failed to fetch project' }
	}
	if (!data) {
		return { error: 'project not found' }
	}
	return data
})

const createProjectDef = toolDefinition({
	name: 'create_project',
	description: 'Create a new project in a workspace',
	inputSchema: zCreateProjectData,
	outputSchema: zCreateProjectResponse.or(errorSchema),
	metadata: { lazy: true },
})

export const createProjectServer = createProjectDef.server(async ({ body }) => {
	const { data, error } = await createProject({ body, auth: env.KANEO_API_TOKEN })
	if (error) {
		return { error: 'failed to create project' }
	}
	if (!data) {
		return { error: 'project not created' }
	}
	return data
})

const updateProjectDef = toolDefinition({
	name: 'update_project',
	description: 'Update an existing project',
	inputSchema: zUpdateProjectData,
	outputSchema: zUpdateProjectResponse.or(errorSchema),
	metadata: { lazy: true },
})

export const updateProjectServer = updateProjectDef.server(async ({ path, body }) => {
	const { data, error } = await updateProject({ path, body, auth: env.KANEO_API_TOKEN })
	if (error) {
		return { error: 'failed to update project' }
	}
	if (!data) {
		return { error: 'project not updated' }
	}
	return data
})

const deleteProjectDef = toolDefinition({
	name: 'delete_project',
	description: 'Delete a project by ID',
	inputSchema: zDeleteProjectData,
	outputSchema: zDeleteProjectResponse.or(errorSchema),
	metadata: { lazy: true },
})

export const deleteProjectServer = deleteProjectDef.server(async ({ path }) => {
	const { data, error } = await deleteProject({ path, auth: env.KANEO_API_TOKEN })
	if (error) {
		return { error: 'failed to delete project' }
	}
	if (!data) {
		return { error: 'project not deleted' }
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
		responseValidator: undefined,
	})
	if (error) {
		return { error: 'failed to fetch workspaces' }
	}
	if (!data) {
		return { error: 'no workspaces' }
	}
	return data.map((d) => ({ ...d, logo: d.logo ?? '', metadata: d.metadata ?? '', description: d.description ?? '' }))
})
