'use client';

import { SpillComposer } from '@/components/SpillComposer';

const questions = [
	'What’s a song you’d never admit to loving?',
	'What should I stop apologising for?',
];

export function TryIt() {
	return (
		<SpillComposer
			label="Your message to Riya"
			questions={questions}
			defaultContent="You were right about the bangs. I should have listened."
			onSend={async () => {}}
			sentNote="This one was just for practice. Nothing was sent."
		/>
	);
}
