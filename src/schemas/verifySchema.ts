import { z } from 'zod';

export const verifySchema = z.object({
	verifyCode: z
		.string()
		.length(6, {
			message: 'Enter all 6 digits of the code',
		}),
});
