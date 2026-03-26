import { nanoid } from 'nanoid'
import { useCallback, useEffect, useState } from 'react'
import type { Conversation } from '../types'
import { loadConversations, saveConversations } from '../utils/storage'

export function useConversations() {
	const [conversations, setConversations] = useState<Conversation[]>([])
	const [activeId, setActiveId] = useState<string | null>(null)
	const [isLoading, setIsLoading] = useState(true)

	useEffect(() => {
		const store = loadConversations()
		setConversations(store.conversations)
		setActiveId(store.activeId)
		setIsLoading(false)
	}, [])

	useEffect(() => {
		if (!isLoading) {
			saveConversations({ activeId, conversations })
		}
	}, [conversations, activeId, isLoading])

	const activeConversation = conversations.find((c) => c.id === activeId)

	const create = useCallback(() => {
		const newConversation: Conversation = {
			id: nanoid(),
			title: 'New Conversation',
			messages: [],
			createdAt: new Date(),
			updatedAt: new Date(),
		}

		setConversations((prev) => [newConversation, ...prev])
		setActiveId(newConversation.id)

		return newConversation.id
	}, [])

	const update = useCallback((id: string, updates: Partial<Conversation>) => {
		setConversations((prev) =>
			prev.map((conv) =>
				conv.id === id
					? { ...conv, ...updates, updatedAt: new Date() }
					: conv
			)
		)
	}, [], )

	const deleteConversation = useCallback((id: string) => {
		setConversations((prev) => {
			const filtered = prev.filter((conv) => conv.id !== id)
			if (activeId === id && filtered.length > 0) {
				setActiveId(filtered[0].id)
			} else if (filtered.length === 0) {
				setActiveId(null)
			}
			return filtered
		})
	}, [activeId])

	const switchTo = useCallback((id: string) => {
		setActiveId(id)
	}, [])

	return {
		conversations,
		activeConversation,
		activeId,
		isLoading,
		create,
		update,
		deleteConversation,
		switchTo,
	}
}
