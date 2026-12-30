'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { AccountPage, textLink } from '@/components/AccountPage';
import { Button } from '@/components/ui/button';
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { signInSchema } from '@/schemas/signInSchema';

const NOT_VERIFIED = 'User not verfied'; // spelled this way in the auth options

export default function SignInForm() {
	const router = useRouter();
	const [verifyName, setVerifyName] = useState<string | null>(null);

	const form = useForm<z.infer<typeof signInSchema>>({
		resolver: zodResolver(signInSchema),
		defaultValues: { identifier: '', password: '' },
	});
	const { isSubmitting, errors } = form.formState;

	const onSubmit = async (data: z.infer<typeof signInSchema>) => {
		setVerifyName(null);
		const result = await signIn('credentials', {
			redirect: false,
			identifier: data.identifier,
			password: data.password,
		});

		if (result?.ok && !result.error) {
			router.replace('/dashboard');
			return;
		}

		if (result?.error === NOT_VERIFIED) {
			form.setError('root', {
				message:
					'You haven’t confirmed your email yet. Use the 6-digit code we sent you.',
			});
			if (!data.identifier.includes('@')) setVerifyName(data.identifier);
			return;
		}

		const isWrongDetails = [
			'CredentialsSignin',
			'User not found',
			'Invalid password',
		].includes(result?.error ?? '');
		form.setError('root', {
			message: isWrongDetails
				? 'That username or password isn’t right.'
				: 'Logging in didn’t work. Try again in a moment.',
		});
	};

	return (
		<AccountPage
			title="Welcome back"
			intro={
				<>
					New here?{' '}
					<Link href="/sign-up" className={textLink}>
						Get your link
					</Link>
				</>
			}
		>
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSubmit)}
					className="space-y-6"
					noValidate
				>
					<FormField
						name="identifier"
						control={form.control}
						render={({ field }) => (
							<FormItem>
								<FormLabel>Email or username</FormLabel>
								<FormControl>
									<Input
										autoComplete="username"
										autoCapitalize="none"
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						name="password"
						control={form.control}
						render={({ field }) => (
							<FormItem>
								<FormLabel>Password</FormLabel>
								<FormControl>
									<Input
										type="password"
										autoComplete="current-password"
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					<div role="alert" className="empty:hidden">
						{errors.root && (
							<p className="font-medium text-destructive">
								{errors.root.message}{' '}
								{verifyName && (
									<Link
										href={`/verify/${encodeURIComponent(verifyName)}`}
										className={textLink}
									>
										Enter your code
									</Link>
								)}
							</p>
						)}
					</div>
					<Button
						type="submit"
						size="lg"
						className="w-full"
						disabled={isSubmitting}
					>
						{isSubmitting ? 'Logging in…' : 'Log in'}
					</Button>
				</form>
			</Form>
		</AccountPage>
	);
}
