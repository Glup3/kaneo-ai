import { MenuIcon, PlusIcon } from 'lucide-react'
import type { Conversation } from '../types'
import { ConversationItem } from './ConversationItem'

interface ConversationSidebarProps {
	conversations: Conversation[]
	activeId: string | null
	onNewConversation: () => void
	onSwitchConversation: (id: string) => void
	onDeleteConversation: (id: string) => void
	isOpen: boolean
	onToggle: () => void
}

export function ConversationSidebar({
	conversations,
	activeId,
	onNewConversation,
	onSwitchConversation,
	onDeleteConversation,
	isOpen,
	onToggle,
}: ConversationSidebarProps) {
	return (
		<>
			<button
				className="chat-mobile-toggle"
				onClick={onToggle}
				aria-label="Toggle conversation list"
				type="button"
			>
				<MenuIcon size={20} />
			</button>
			
			<div
				className={`chat-overlay ${isOpen ? 'open' : ''}`}
				onClick={onToggle}
				aria-hidden="true"
			/>
			
			<aside className={`chat-sidebar ${isOpen ? 'open' : ''}`}>
				<div className="chat-sidebar-header">
					<span className="chat-sidebar-title">Conversations</span>
					<button
						className="chat-new-button"
						onClick={() => {
							onNewConversation()
							if (window.innerWidth < 768) {
								onToggle()
							}
						}}
						aria-label="New conversation"
						type="button"
					>
						<PlusIcon size={16} />
						<span>New</span>
					</button>
				</div>
				
				<div className="chat-conversation-list">
					{conversations.length === 0 ? (
						<div style={{ padding: 'var(--space-lg)', textAlign: 'center', color: 'var(--sea-ink-soft)', fontSize: '0.875rem' }}>
							No conversations yet
						</div>
					) : (
						conversations.map((conversation) => (
							<ConversationItem
								key={conversation.id}
								conversation={conversation}
								isActive={conversation.id === activeId}
								onClick={() => {
									onSwitchConversation(conversation.id)
									if (window.innerWidth < 768) {
										onToggle()
									}
								}}
								onDelete={() => onDeleteConversation(conversation.id)}
							/>
						))
					)}
				</div>
			</aside>
		</>
	)
}
