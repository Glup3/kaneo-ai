import type { ChatMessages } from '#/lib/demo-ai-hook'

export interface Conversation {
	id: string
	title: string
	messages: ChatMessages
	createdAt: Date
	updatedAt: Date
}

export interface ConversationStore {
	conversations: Conversation[]
	activeId: string | null
}
