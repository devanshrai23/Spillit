'use client';

import { useState } from 'react';
import Link from 'next/link';
import axios, { AxiosError } from 'axios';
import { suggestMessages } from '@/app/actions';
import { SpillComposer } from '@/components/SpillComposer';
import { buttonVariants } from '@/components/ui/button';
import { ApiResponse } from '@/types/ApiResponse';

const starterQuestions = [
	'What’s your favorite movie?',
	'Do you have any pets?',
	'What’s your dream job?',
];

const parseQuestions = (text: string) =>
	[...new Set(text.split('||').map((question) => question.trim()))].filter(
		Boolean,
	);

export function SendMessage({ username }: { username: string }) {
	const [questions, setQuestions] = useState(starterQuestions);

	const send = async (content: string) => {
		try {
			await axios.post<ApiResponse>('/api/send-message', {
				username,
				content,
			});
		} catch (error) {
			const status = (error as AxiosError<ApiResponse>).response?.status;
			throw new Error(
				status === 403
					? `${username} just stopped taking messages.`
					: 'Your message didn’t send. Check your connection and try again.',
			);
		}
	};

	const loadQuestions = async () => {
		try {
			const result = await suggestMessages();
			const next = parseQuestions(result.text);
			if (next.length > 0) setQuestions(next);
		} catch (error) {
			console.error('Could not load questions:', error);
		}
	};

	return (
		<SpillComposer
			label="Your message"
			questions={questions}
			onSend={send}
			onMoreQuestions={loadQuestions}
			sentNote={`Spilled. ${username} has 48 hours to read it.`}
			afterSend={
				<Link
					href="/sign-up"
					className={buttonVariants({ variant: 'ink' })}
				>
					Get your own link
				</Link>
			}
		/>
	);
}
