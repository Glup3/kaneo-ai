import { Conversation as AIConversation, ConversationContent, ConversationScrollButton } from '#/components/ai-elements/conversation'
import { Message, MessageContent, MessageResponse } from '#/components/ai-elements/message'
import type { ChatMessages } from '#/lib/demo-ai-hook'

interface ChatMessagesProps {
	messages: ChatMessages
}

export function ChatMessages({ messages }: ChatMessagesProps) {
	if (messages.length === 0) {
		return null
	}

	return (
		<AIConversation className="chat-messages-container">
			<ConversationContent>
				{messages.map((message) => (
					<Message from={message.role} key={message.id}>
						<MessageContent>
							{message.parts.map((part, index) => {
								if (part.type === 'text' && part.content) {
									return (
										<MessageResponse key={`${message.id}-${index}`}>
											{part.content}
										</MessageResponse>
									)
								}
								return null
							})}
						</MessageContent>
					</Message>
				))}
			</ConversationContent>
			<ConversationScrollButton />
		</AIConversation>
	)
}
