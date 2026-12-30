import { z } from 'zod';

export const messageSchema = z.object({
	content: z
		.string()
		.min(10, { message: 'Write at least 10 characters.' })
		.max(300, {
			message: 'Keep it to 300 characters or fewer.',
		}),
});
