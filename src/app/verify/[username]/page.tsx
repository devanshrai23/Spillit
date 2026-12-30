'use client';

import { useParams, useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import axios, { AxiosError } from 'axios';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { AccountPage } from '@/components/AccountPage';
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
import { toast } from '@/components/ui/toast';
import { verifySchema } from '@/schemas/verifySchema';
import { ApiResponse } from '@/types/ApiResponse';

const serverErrors: Record<string, string> = {
	'Incorrect verification code': 'That code isn’t right. Check the email again.',
	'Verification Code expired':
		'That code has expired. Sign up again with the same email to get a new one.',
	'User not found': 'We can’t find that account. Try signing up again.',
};

export default function VerifyAccount() {
	const router = useRouter();
	const params = useParams<{ username: string }>();
	const form = useForm<z.infer<typeof verifySchema>>({
		resolver: zodResolver(verifySchema),
		defaultValues: { verifyCode: '' },
	});
	const { isSubmitting } = form.formState;

	const onSubmit = async (data: z.infer<typeof verifySchema>) => {
		try {
			await axios.post<ApiResponse>('/api/verify-code', {
				username: params.username,
				code: data.verifyCode,
			});
			toast.add({
				title: 'Email confirmed',
				description: 'Log in to open your link.',
				type: 'success',
			});
			router.replace('/sign-in');
		} catch (error) {
			const message = (error as AxiosError<ApiResponse>).response?.data
				?.message;
			form.setError('verifyCode', {
				message:
					serverErrors[message ?? ''] ??
					'We couldn’t check that code. Try again in a moment.',
			});
		}
	};

	return (
		<AccountPage
			title="Check your email"
			intro="We sent you a 6-digit code. It works for one hour."
		>
			<Form {...form}>
				<form
					onSubmit={form.handleSubmit(onSubmit)}
					className="space-y-6"
					noValidate
				>
					<FormField
						name="verifyCode"
						control={form.control}
						render={({ field }) => (
							<FormItem>
								<FormLabel>Your code</FormLabel>
								<FormControl>
									<Input
										inputMode="numeric"
										autoComplete="one-time-code"
										maxLength={6}
										className="h-16 text-3xl font-semibold tracking-[0.3em] tabular-nums"
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					<Button
						type="submit"
						size="lg"
						className="w-full"
						disabled={isSubmitting}
					>
						{isSubmitting ? 'Checking…' : 'Confirm email'}
					</Button>
				</form>
			</Form>
		</AccountPage>
	);
}
