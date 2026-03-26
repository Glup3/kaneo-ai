import { PromptInput, PromptInputBody, PromptInputProvider, PromptInputSubmit, PromptInputTextarea } from '#/components/ai-elements/prompt-input'
import type { PromptInputMessage } from '#/components/ai-elements/prompt-input'

interface ChatInputProps {
	onSubmit: (message: string) => void
	isLoading: boolean
}

export function ChatInput({ onSubmit, isLoading }: ChatInputProps) {
	const handleSubmit = (message: PromptInputMessage) => {
		if (message.text.trim()) {
			onSubmit(message.text)
		}
	}

	return (
		<div className="chat-input-container">
			<PromptInputProvider>
				<PromptInput onSubmit={handleSubmit}>
					<PromptInputBody>
						<PromptInputTextarea placeholder="Type your message..." />
					</PromptInputBody>
					<PromptInputSubmit status={isLoading ? 'streaming' : 'ready'} />
				</PromptInput>
			</PromptInputProvider>
		</div>
	)
}
