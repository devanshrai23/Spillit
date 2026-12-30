import { z } from 'zod';

export const usernameValidation = z
	.string()
	.min(3, { message: 'Use at least 3 characters' })
	.max(20, { message: 'Use 20 characters or fewer' })
	.regex(/^[a-zA-Z0-9_]+$/, {
		message: 'Use only letters, numbers and underscores',
	});

export const signUpSchema = z.object({
	username: usernameValidation,
	email: z
		.string()
		.email({ message: 'Enter a full email address, like name@example.com' }),
	password: z
		.string()
		.min(6, {
			message: 'Use at least 6 characters',
		}),
});
