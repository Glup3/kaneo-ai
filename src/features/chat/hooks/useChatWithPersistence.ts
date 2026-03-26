import { useCallback, useEffect, useRef, useState } from 'react'
import { useGuitarRecommendationChat } from '#/lib/demo-ai-hook'
import type { ChatMessages } from '#/lib/demo-ai-hook'
import { generateTitle } from '../utils/generateTitle'

interface UseChatWithPersistenceProps {
	activeConversation: { id: string; messages: ChatMessages } | null
	onUpdateConversation: (id: string, updates: { messages: ChatMessages; title?: string; updatedAt: Date }) => void
}

export function useChatWithPersistence({ activeConversation, onUpdateConversation }: UseChatWithPersistenceProps) {
	const [localMessages, setLocalMessages] = useState<ChatMessages>([])
	const { messages: chatMessages, sendMessage: chatSendMessage, isLoading, stop } = useGuitarRecommendationChat()
	
	const hasGeneratedTitle = useRef(false)
	const previousConversationId = useRef<string | null>(null)
	const previousChatMessagesLength = useRef(0)
	const onUpdateRef = useRef(onUpdateConversation)

	onUpdateRef.current = onUpdateConversation

	useEffect(() => {
		if (activeConversation) {
			if (previousConversationId.current !== activeConversation.id) {
				setLocalMessages(activeConversation.messages || [])
				hasGeneratedTitle.current = false
				previousChatMessagesLength.current = 0
				previousConversationId.current = activeConversation.id
			}
		} else {
			setLocalMessages([])
			previousConversationId.current = null
			previousChatMessagesLength.current = 0
		}
	}, [activeConversation?.id, activeConversation?.messages])

	useEffect(() => {
		if (chatMessages.length > 0 && activeConversation) {
			setLocalMessages(chatMessages)
			
			if (chatMessages.length !== previousChatMessagesLength.current) {
				previousChatMessagesLength.current = chatMessages.length
				
				onUpdateRef.current(activeConversation.id, {
					messages: chatMessages,
					updatedAt: new Date(),
				})

				if (
					chatMessages.length === 2 &&
					!hasGeneratedTitle.current
				) {
					hasGeneratedTitle.current = true
					
					const firstUserMessage = chatMessages[0]?.parts?.[0]
					if (firstUserMessage?.type === 'text' && firstUserMessage.content) {
						generateTitle(firstUserMessage.content).then((title) => {
							onUpdateRef.current(activeConversation.id, {
								messages: chatMessages,
								title,
								updatedAt: new Date(),
							})
						})
					}
				}
			}
		}
	}, [chatMessages, activeConversation?.id])

	const sendMessage = useCallback(
		(message: string) => {
			chatSendMessage(message)
		},
		[chatSendMessage],
	)

	return {
		messages: localMessages,
		sendMessage,
		isLoading,
		stop,
	}
}
