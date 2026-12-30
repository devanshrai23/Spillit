'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import axios, { AxiosError } from 'axios';
import { useForm, useWatch } from 'react-hook-form';
import { useDebounceValue } from 'usehooks-ts';
import * as z from 'zod';
import { AccountPage, textLink } from '@/components/AccountPage';
import { Button } from '@/components/ui/button';
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { signUpSchema, usernameValidation } from '@/schemas/signUpSchema';
import { ApiResponse } from '@/types/ApiResponse';

type NameCheck = { name: string; result: 'free' | 'taken' };

const serverErrors: Record<string, string> = {
	'Username already exists': 'That username is taken. Try another.',
	'Email already exists with this email':
		'That email already has an account. Log in instead.',
};

export default function SignUpForm() {
	const router = useRouter();
	const [nameCheck, setNameCheck] = useState<NameCheck | null>(null);

	const form = useForm<z.infer<typeof signUpSchema>>({
		resolver: zodResolver(signUpSchema),
		defaultValues: { username: '', email: '', password: '' },
	});
	const { isSubmitting, errors } = form.formState;
	const username = useWatch({ control: form.control, name: 'username' });
	const [debouncedUsername] = useDebounceValue(username, 300);

	useEffect(() => {
		if (!usernameValidation.safeParse(debouncedUsername).success) return;

		const controller = new AbortController();
		axios
			.get<ApiResponse>('/api/check-unique-username', {
				params: { username: debouncedUsername },
				signal: controller.signal,
			})
			.then(() => setNameCheck({ name: debouncedUsername, result: 'free' }))
			.catch((error: AxiosError<ApiResponse>) => {
				// Only a 400 means "taken". Signing up checks again anyway.
				if (error.response?.status === 400) {
					setNameCheck({ name: debouncedUsername, result: 'taken' });
				}
			});
		return () => controller.abort();
	}, [debouncedUsername]);

	// Ignore an answer about a name that has since been edited
	const nameResult = nameCheck?.name === username ? nameCheck.result : null;

	const onSubmit = async (data: z.infer<typeof signUpSchema>) => {
		try {
			await axios.post<ApiResponse>('/api/sign-up', data);
			router.replace(`/verify/${data.username}`);
		} catch (error) {
			const message = (error as AxiosError<ApiResponse>).response?.data
				?.message;
			form.setError('root', {
				message:
					serverErrors[message ?? ''] ??
					'We couldn’t create your account. Try again in a moment.',
			});
		}
	};

	return (
		<AccountPage
			title="Get your link"
			intro={
				<>
					Already have one?{' '}
					<Link href="/sign-in" className={textLink}>
						Log in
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
						name="username"
						control={form.control}
						render={({ field }) => (
							<FormItem>
								<FormLabel>Username</FormLabel>
								<FormControl>
									<Input
										autoComplete="username"
										autoCapitalize="none"
										spellCheck={false}
										{...field}
									/>
								</FormControl>
								<FormDescription
									aria-live="polite"
									className={
										nameResult === 'taken'
											? 'font-medium text-destructive'
											: 'text-foreground'
									}
								>
									{nameResult === 'taken'
										? `${username} is taken. Try another.`
										: nameResult === 'free'
											? `${username} is yours if you want it.`
											: 'This goes in your link, so friends will see it.'}
								</FormDescription>
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						name="email"
						control={form.control}
						render={({ field }) => (
							<FormItem>
								<FormLabel>Email</FormLabel>
								<FormControl>
									<Input
										type="email"
										autoComplete="email"
										{...field}
									/>
								</FormControl>
								<FormDescription className="text-foreground">
									We’ll send a 6-digit code to confirm it.
								</FormDescription>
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
										autoComplete="new-password"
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
								{errors.root.message}
							</p>
						)}
					</div>
					<Button
						type="submit"
						size="lg"
						className="w-full"
						disabled={isSubmitting}
					>
						{isSubmitting ? 'Creating your link…' : 'Create my link'}
					</Button>
				</form>
			</Form>
		</AccountPage>
	);
}
