import type { ConversationStore } from '../types'

const STORAGE_KEY = 'kaneo-conversations'

export function loadConversations(): ConversationStore {
	try {
		const stored = localStorage.getItem(STORAGE_KEY)
		if (!stored) {
			return { conversations: [], activeId: null }
		}
		
		const parsed = JSON.parse(stored)
		
		if (!Array.isArray(parsed.conversations)) {
			return { conversations: [], activeId: null }
		}
		
		const conversations = parsed.conversations.map((conv: any) => ({
			...conv,
			createdAt: new Date(conv.createdAt),
			updatedAt: new Date(conv.updatedAt),
		}))
		
		return {
			conversations,
			activeId: parsed.activeId || null,
		}
	} catch (error) {
		console.error('Failed to load conversations from localStorage:', error)
		return { conversations: [], activeId: null }
	}
}

export function saveConversations(store: ConversationStore): void {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
	} catch (error) {
		if (error instanceof DOMException && error.name === 'QuotaExceededError') {
			console.error('localStorage quota exceeded. Consider clearing old conversations.')
		} else {
			console.error('Failed to save conversations to localStorage:', error)
		}
	}
}

export function clearConversations(): void {
	try {
		localStorage.removeItem(STORAGE_KEY)
	} catch (error) {
		console.error('Failed to clear conversations from localStorage:', error)
	}
}
