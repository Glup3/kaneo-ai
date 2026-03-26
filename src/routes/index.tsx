import { createFileRoute } from '@tanstack/react-router'

import { ChatPageContent } from '#/features/chat'

export const Route = createFileRoute('/')({
	component: ChatPageContent,
})
