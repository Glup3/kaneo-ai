export async function generateTitle(firstMessage: string): Promise<string> {
	try {
		const response = await fetch('/demo/api/ai/chat', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				messages: [
					{
						role: 'user',
						content: `Generate a very brief title (maximum 6 words) for a conversation that starts with this message: "${firstMessage}". Only respond with the title, nothing else.`,
					},
				],
			}),
		})

		if (!response.ok) {
			throw new Error('Failed to generate title')
		}

		const reader = response.body?.getReader()
		if (!reader) {
			throw new Error('No response body')
		}

		const decoder = new TextDecoder()
		let title = ''

		while (true) {
			const { done, value } = await reader.read()
			if (done) break

			const chunk = decoder.decode(value, { stream: true })
			title += chunk
		}

		return title.trim().slice(0, 50)
	} catch (error) {
		console.error('Failed to generate title:', error)
		return firstMessage.slice(0, 40) + (firstMessage.length > 40 ? '...' : '')
	}
}
