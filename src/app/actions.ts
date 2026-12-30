'use server';

import { generateText } from 'ai';
import { google } from '@ai-sdk/google';

export async function suggestMessages() {
	try {
		const { text } = await generateText({
			model: google('gemini-3.6-flash'),
			prompt: "Create a list of 3 open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous messaging platform, like 'What's a secret talent you have?'. Do not include quotes or numbering.",
		});
		return { success: true, text };
	} catch (error) {
		console.error('Error generating messages:', error);
		return {
			success: false,
			text: "What's your favorite movie?||Do you have any pets?||What's your dream job?",
		};
	}
}
