import { useCallback, useState } from 'react'
import { ChatInput } from './components/ChatInput'
import { ChatMessages } from './components/ChatMessages'
import { ConversationSidebar } from './components/ConversationSidebar'
import { EmptyState } from './components/EmptyState'
import { useConversations } from './hooks/useConversations'
import { useChatWithPersistence } from './hooks/useChatWithPersistence'

export function ChatPageContent() {
	const [sidebarOpen, setSidebarOpen] = useState(false)
	
	const {
		conversations,
		activeConversation,
		activeId,
		isLoading: conversationsLoading,
		create,
		update,
		deleteConversation,
		switchTo,
	} = useConversations()

	const { messages, sendMessage, isLoading } = useChatWithPersistence({
		activeConversation: activeConversation ? { id: activeConversation.id, messages: activeConversation.messages } : null,
		onUpdateConversation: update,
	})

	const handleSendMessage = useCallback(
		(message: string) => {
			if (!activeId) {
				create()
			}
			sendMessage(message)
		},
		[activeId, create, sendMessage],
	)

	const handleNewConversation = useCallback(() => {
		create()
	}, [create])

	const handleToggleSidebar = useCallback(() => {
		setSidebarOpen((prev) => !prev)
	}, [])

	if (conversationsLoading) {
		return (
			<div className="chat-container">
				<div className="chat-main">
					<div className="chat-empty-state">
						<div className="chat-empty-state-card">
							<p style={{ color: 'var(--sea-ink-soft)' }}>Loading...</p>
						</div>
					</div>
				</div>
			</div>
		)
	}

	return (
		<div className="chat-container">
			<ConversationSidebar
				conversations={conversations}
				activeId={activeId}
				onNewConversation={handleNewConversation}
				onSwitchConversation={switchTo}
				onDeleteConversation={deleteConversation}
				isOpen={sidebarOpen}
				onToggle={handleToggleSidebar}
			/>

			<main className="chat-main">
				{!activeConversation || messages.length === 0 ? (
					<EmptyState onSendMessage={handleSendMessage} />
				) : (
					<ChatMessages messages={messages} />
				)}
				
				<ChatInput onSubmit={handleSendMessage} isLoading={isLoading} />
			</main>
		</div>
	)
}
