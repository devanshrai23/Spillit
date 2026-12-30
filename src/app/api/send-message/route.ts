import dbConnect from '@/lib/dbConnect';
import UserModel from '@/model/user.model';
import { Message } from '@/model/user.model';
import { messageSchema } from '@/schemas/messageSchema';
import { usernameValidation } from '@/schemas/signUpSchema';

const sendMessageSchema = messageSchema.extend({
	username: usernameValidation,
});

export async function POST(request: Request) {
	// A malformed JSON body becomes null, which fails validation below
	const body = await request.json().catch(() => null);
	const result = sendMessageSchema.safeParse(body);
	if (!result.success) {
		return Response.json(
			{
				success: false,
				message: result.error.issues
					.map((issue) => issue.message)
					.join(', '),
			},
			{ status: 400 },
		);
	}
	const { username, content } = result.data;

	await dbConnect();

	try {
		const user = await UserModel.findOne({ username: username });
		if (!user) {
			return Response.json(
				{
					success: false,
					message: 'User not found',
				},
				{ status: 404 },
			);
		}

		if (!user.isAcceptingMessage) {
			return Response.json(
				{
					success: false,
					message: 'User is not accepting messages',
				},
				{ status: 403 },
			);
		}

		const fortyEightHoursAgo = new Date(Date.now() - 48 * 60 * 60 * 1000);
		
		// Auto-delete messages older than 48 hours
		user.messages = user.messages.filter(msg => new Date(msg.createdAt) >= fortyEightHoursAgo) as Message[];

		const newMessage = { content, createdAt: new Date() };
		user.messages.push(newMessage as Message);
		await user.save();

		return Response.json(
			{
				success: true,
				message: 'Message sent successfully',
			},
			{ status: 200 },
		);
	} catch (error) {
		return Response.json(
			{
				success: false,
				message: 'Error sending message',
			},
			{ status: 500 },
		);
	}
}
