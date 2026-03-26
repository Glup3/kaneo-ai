import { toolDefinition } from '@tanstack/ai'
import { z } from 'zod'

import { env } from '#/env'
import { createTask, deleteTask, getTask, listTasks, updateTask } from '#/kaneo'
import {
	zCreateTaskData,
	zCreateTaskResponse,
	zDeleteTaskData,
	zDeleteTaskResponse,
	zGetTaskData,
	zGetTaskResponse,
	zListTasksData,
	zUpdateTaskData,
	zUpdateTaskResponse,
} from '#/kaneo/zod.gen'

const errorSchema = z.object({ error: z.string() })

const listTasksDef = toolDefinition({
	name: 'list_tasks',
	description: 'List all tasks for a project',
	inputSchema: zListTasksData,
	outputSchema: z.any().or(errorSchema),
})

export const listTasksServer = listTasksDef.server(async ({ path }) => {
	const { data, error } = await listTasks({ path, auth: env.KANEO_API_TOKEN })
	if (error) {
		return { error: 'failed to fetch tasks' }
	}
	if (!data) {
		return { error: 'no tasks' }
	}
	return data
})

const getTaskDef = toolDefinition({
	name: 'get_task',
	description: 'Get a specific task by ID',
	inputSchema: zGetTaskData,
	outputSchema: zGetTaskResponse.or(errorSchema),
	metadata: { lazy: true },
})

export const getTaskServer = getTaskDef.server(async ({ path }) => {
	const { data, error } = await getTask({ path, auth: env.KANEO_API_TOKEN })
	if (error) {
		return { error: 'failed to fetch task' }
	}
	if (!data) {
		return { error: 'task not found' }
	}
	return data
})

const createTaskDef = toolDefinition({
	name: 'create_task',
	description: 'Create a new task',
	inputSchema: zCreateTaskData,
	outputSchema: zCreateTaskResponse.or(errorSchema),
})

export const createTaskServer = createTaskDef.server(async ({ path, body }) => {
	const { data, error } = await createTask({ path, body, auth: env.KANEO_API_TOKEN })
	if (error) {
		return { error: 'failed to create task' }
	}
	if (!data) {
		return { error: 'task not created' }
	}
	return data
})

const updateTaskDef = toolDefinition({
	name: 'update_task',
	description: 'Update an existing task',
	inputSchema: zUpdateTaskData,
	outputSchema: zUpdateTaskResponse.or(errorSchema),
	metadata: { lazy: true },
})

export const updateTaskServer = updateTaskDef.server(async ({ path, body }) => {
	const { data, error } = await updateTask({ path, body, auth: env.KANEO_API_TOKEN })
	if (error) {
		return { error: 'failed to update task' }
	}
	if (!data) {
		return { error: 'task not updated' }
	}
	return data
})

const deleteTaskDef = toolDefinition({
	name: 'delete_task',
	description: 'Delete a task',
	inputSchema: zDeleteTaskData,
	outputSchema: zDeleteTaskResponse.or(errorSchema),
	metadata: { lazy: true },
})

export const deleteTaskServer = deleteTaskDef.server(async ({ path }) => {
	const { data, error } = await deleteTask({ path, auth: env.KANEO_API_TOKEN })
	if (error) {
		return { error: 'failed to delete task' }
	}
	if (!data) {
		return { error: 'task not deleted' }
	}
	return data
})
