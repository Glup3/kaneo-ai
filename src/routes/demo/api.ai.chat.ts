import { chat, maxIterations, toServerSentEventsResponse } from '@tanstack/ai'
import { createAnthropicChat } from '@tanstack/ai-anthropic'
import { createFileRoute } from '@tanstack/react-router'

import { env } from '#/env'
import {
	createProjectServer,
	deleteProjectServer,
	getProjectServer,
	listProjectsServer,
	listWorkspacesServer,
	updateProjectServer,
} from '#/tools/projects'
import {
	createTaskServer,
	deleteTaskServer,
	getTaskServer,
	listTasksServer,
	updateTaskServer,
} from '#/tools/tasks'

const SYSTEM_PROMPT = `You are the helpful assistant of the tech product manager. You manage the kanban boards via the given tools.
`

export const Route = createFileRoute('/demo/api/ai/chat')({
	server: {
		handlers: {
			POST: async ({ request }) => {
				// Capture request signal before reading body (it may be aborted after body is consumed)
				const requestSignal = request.signal

				// If request is already aborted, return early
				if (requestSignal.aborted) {
					return new Response(null, { status: 499 }) // 499 = Client Closed Request
				}

				const abortController = new AbortController()

				try {
					const body = await request.json()
					const { messages } = body

					const adapter = createAnthropicChat('glm-5' as unknown as 'claude-opus-4-6', env.ANTHROPIC_API_KEY, {
						baseURL: env.ANTHROPIC_API_URL,
					})

					const stream = chat({
						adapter,
						tools: [
							listProjectsServer,
							listWorkspacesServer,
							getProjectServer,
							createProjectServer,
							updateProjectServer,
							deleteProjectServer,
							listTasksServer,
							getTaskServer,
							createTaskServer,
							updateTaskServer,
							deleteTaskServer,
						],
						systemPrompts: [SYSTEM_PROMPT],
						agentLoopStrategy: maxIterations(5),
						messages,
						abortController,
					})

					return toServerSentEventsResponse(stream, { abortController })
				} catch (error: any) {
					// If request was aborted, return early (don't send error response)
					if (error.name === 'AbortError' || abortController.signal.aborted) {
						return new Response(null, { status: 499 }) // 499 = Client Closed Request
					}
					return new Response(JSON.stringify({ error: 'Failed to process chat request' }), {
						status: 500,
						headers: { 'Content-Type': 'application/json' },
					})
				}
			},
		},
	},
})
