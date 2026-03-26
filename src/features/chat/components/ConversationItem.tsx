import { Trash2Icon } from 'lucide-react'
import type { Conversation } from '../types'

interface ConversationItemProps {
	conversation: Conversation
	isActive: boolean
	onClick: () => void
	onDelete: () => void
}

function formatRelativeTime(date: Date): string {
	const now = new Date()
	const diffMs = now.getTime() - date.getTime()
	const diffMins = Math.floor(diffMs / 60000)
	const diffHours = Math.floor(diffMs / 3600000)
	const diffDays = Math.floor(diffMs / 86400000)

	if (diffMins < 1) return 'Just now'
	if (diffMins < 60) return `${diffMins}m ago`
	if (diffHours < 24) return `${diffHours}h ago`
	if (diffDays === 1) return 'Yesterday'
	if (diffDays < 7) return `${diffDays}d ago`
	
	return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function ConversationItem({ conversation, isActive, onClick, onDelete }: ConversationItemProps) {
	const handleDeleteClick = (e: React.MouseEvent) => {
		e.stopPropagation()
		if (window.confirm('Delete this conversation?')) {
			onDelete()
		}
	}

	return (
		<div
			className={`conversation-item ${isActive ? 'active' : ''}`}
			onClick={onClick}
			onKeyDown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault()
					onClick()
				}
			}}
			role="button"
			tabIndex={0}
			aria-label={`Conversation: ${conversation.title}`}
		>
			<div className="conversation-item-content">
				<div className="conversation-item-title">
					{conversation.title}
				</div>
				<div className="conversation-item-time">
					{formatRelativeTime(conversation.updatedAt)}
				</div>
			</div>
			
			<button
				className="conversation-item-delete"
				onClick={handleDeleteClick}
				aria-label="Delete conversation"
				type="button"
			>
				<Trash2Icon size={16} />
			</button>
		</div>
	)
}
