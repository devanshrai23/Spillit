import dbConnect from '@/lib/dbConnect';
import userModel from '@/model/user.model';
import bcrypt from 'bcryptjs';
import { sendVerificationEmail } from '@/helpers/sendVerificationEmail';
import { signUpSchema } from '@/schemas/signUpSchema';

export async function POST(request: Request) {
	// A malformed JSON body becomes null, which fails validation below
	const body = await request.json().catch(() => null);
	const result = signUpSchema.safeParse(body);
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
	const { username, email, password } = result.data;

	await dbConnect();

	try {

		const existingUserVerifiedByUsername = await userModel.findOne({
			username,
			isVerified: true,
		});
		if (existingUserVerifiedByUsername) {
			return new Response(
				JSON.stringify({
					success: false,
					message: 'Username already exists',
				}),
				{ status: 400 },
			);
		}

		const existingUserByEmail = await userModel.findOne({ email });
		const verifyCode = Math.floor(
			100000 + Math.random() * 900000,
		).toString(); // Generate a 6-digit verification code
		if (existingUserByEmail) {
			if (existingUserByEmail.isVerified) {
				return new Response(
					JSON.stringify({
						success: false,
						message: 'Email already exists with this email',
					}),
					{ status: 400 },
				);
			} else {
				const hashedPassword = await bcrypt.hash(
					password,
					10,
				);
				existingUserByEmail.password = hashedPassword;
				existingUserByEmail.username = username;
				existingUserByEmail.verifyCode = verifyCode;
				existingUserByEmail.verifyCodeExpiry = new Date(
					Date.now() + 60 * 60 * 1000,
				); // Set expiry to 1 hour from now

				await existingUserByEmail.save();
			}
		} else {
			const hashedPassword = await bcrypt.hash(password, 10);
			const expiryDate = new Date();
			expiryDate.setHours(expiryDate.getHours() + 1); // Set expiry to 1 hour from now
			const newUser = new userModel({
				username,
				email,
				password: hashedPassword,
				verifyCode,
				verifyCodeExpiry: expiryDate,
				isVerified: false,
				isAcceptingMessage: false,
				messages: [],
			});

			await newUser.save();
		}

		// Send Verification Email for both new users and unverified existing users
		const emailResponse = await sendVerificationEmail(
			email,
			username,
			verifyCode,
		);
		if (!emailResponse.success) {
			return new Response(
				JSON.stringify({
					success: false,
					message: emailResponse.message,
				}),
				{ status: 500 },
			);
		}

		return new Response(
			JSON.stringify({
				success: true,
				message: 'User registered successfully. Verification email sent.',
			}),
			{ status: 201 },
		);
	} catch (error) {
		console.error('Error in sign-up route:', error);
		return new Response(
			JSON.stringify({
				success: false,
				message: 'Internal server error',
			}),
			{ status: 500 },
		);
	}
}
