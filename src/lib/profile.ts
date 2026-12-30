import { cache } from 'react';
import dbConnect from '@/lib/dbConnect';
import UserModel from '@/model/user.model';
import { usernameValidation } from '@/schemas/signUpSchema';

/** What a visitor may know about a profile. Null when nobody has the name. */
export const getPublicProfile = cache(async (username: string) => {
	const parsed = usernameValidation.safeParse(username);
	if (!parsed.success) return null;

	await dbConnect();
	const user = await UserModel.findOne({ username: parsed.data })
		.select('username isAcceptingMessage')
		.lean();
	if (!user) return null;

	return {
		username: user.username,
		isAcceptingMessages: user.isAcceptingMessage,
	};
});
