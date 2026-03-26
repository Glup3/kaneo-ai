import { MessageSquareIcon, PlusIcon } from 'lucide-react'

interface EmptyStateProps {
	onSendMessage: (message: string) => void
	suggestion?: string
}

export function EmptyState({ onSendMessage, suggestion = 'What can you help me with?' }: EmptyStateProps) {
	return (
		<div className="chat-empty-state">
			<div className="chat-empty-state-card">
				<div className="chat-empty-state-icon animate-fade-in-up">
					<MessageSquareIcon size={32} />
				</div>
				
				<h2 className="chat-empty-state-title animate-fade-in-up animate-delay-1">
					Start a Conversation
				</h2>
				
				<p className="chat-empty-state-description animate-fade-in-up animate-delay-2">
					Ask me anything. I'm here to help you explore ideas, answer questions, and assist with your tasks.
				</p>
				
				{suggestion && (
					<button
						onClick={() => onSendMessage(suggestion)}
						className="chat-suggestion animate-fade-in-up animate-delay-3"
						type="button"
					>
						<PlusIcon size={16} />
						<span>{suggestion}</span>
					</button>
				)}
			</div>
		</div>
	)
}
