'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import axios, { AxiosError } from 'axios';
import { InboxMessage, MessageCard } from '@/components/MessageCard';
import { Button, buttonVariants } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { toast } from '@/components/ui/toast';
import { hoursLeftFor } from '@/lib/drying';
import { cn } from '@/lib/utils';
import { ApiResponse } from '@/types/ApiResponse';

const MINUTE = 60 * 1000;

const showError = (title: string) =>
	toast.add({ title, description: 'Try again in a moment.', type: 'error' });

export default function Dashboard() {
	const { data: session, status } = useSession();
	const username = session?.user?.username;

	const [messages, setMessages] = useState<InboxMessage[] | null>(null);
	const [isRefreshing, setIsRefreshing] = useState(false);
	// null until we know, so the switch never shows a state we made up
	const [isAccepting, setIsAccepting] = useState<boolean | null>(null);
	const [isSwitching, setIsSwitching] = useState(false);
	const switchLock = useRef(false);
	const [now, setNow] = useState(() => Date.now());

	useEffect(() => {
		const timer = setInterval(() => setNow(Date.now()), MINUTE);
		return () => clearInterval(timer);
	}, []);

	const fetchMessages = useCallback(async () => {
		try {
			const response = await axios.get('/api/get-messages');
			setMessages(response.data.messages ?? []);
		} catch (error) {
			const response = (error as AxiosError<ApiResponse>).response;
			// The API answers 401 "User not found" for an empty inbox
			if (
				response?.status === 401 &&
				response.data.message === 'User not found'
			) {
				setMessages([]);
			} else {
				setMessages((current) => current ?? []);
				showError('Your messages didn’t load');
			}
		}
		setNow(Date.now());
	}, []);

	const fetchAccepting = useCallback(async () => {
		try {
			const response =
				await axios.get<ApiResponse>('/api/accept-messages');
			setIsAccepting(response.data.isAcceptingMessages ?? false);
		} catch {
			showError('Your link settings didn’t load');
		}
	}, []);

	useEffect(() => {
		if (!username) return;
		// eslint-disable-next-line react-hooks/set-state-in-effect -- state is only set after the request resolves
		fetchMessages();
		fetchAccepting();
	}, [username, fetchMessages, fetchAccepting]);

	const refresh = async () => {
		setIsRefreshing(true);
		await fetchMessages();
		setIsRefreshing(false);
	};

	const changeAccepting = async (accepting: boolean) => {
		if (switchLock.current) return;
		switchLock.current = true;
		setIsSwitching(true);
		try {
			await axios.post('/api/accept-messages', {
				acceptMessages: accepting,
			});
			setIsAccepting(accepting);
		} catch {
			showError('Your link didn’t change');
		} finally {
			setIsSwitching(false);
			switchLock.current = false;
		}
	};

	const deleteMessage = async (messageId: string) => {
		try {
			await axios.delete(`/api/delete-message/${messageId}`);
			setMessages(
				(current) =>
					current?.filter((message) => message._id !== messageId) ??
					null,
			);
			toast.add({ title: 'Message deleted' });
		} catch {
			showError('That message wasn’t deleted');
		}
	};

	if (status === 'loading') {
		return (
			<main className="grow" aria-busy="true">
				<p className="sr-only">Loading your messages</p>
			</main>
		);
	}

	if (!username) {
		return (
			<main className="mx-auto w-full max-w-6xl grow px-5 pt-4 md:px-8 lg:pt-12">
				<h1 className="text-5xl md:text-7xl">
					Log in to see your messages
				</h1>
				<Link
					href="/sign-in"
					className={buttonVariants({
						variant: 'ink',
						size: 'lg',
						className: 'mt-8',
					})}
				>
					Log in
				</Link>
			</main>
		);
	}

	const profileUrl = `${window.location.origin}/u/${username}`;

	const copyLink = async () => {
		try {
			await navigator.clipboard.writeText(profileUrl);
			toast.add({ title: 'Link copied', type: 'success' });
		} catch {
			toast.add({
				title: 'Your browser blocked copying',
				description: 'Select the link and copy it yourself.',
				type: 'error',
			});
		}
	};

	const visible =
		messages?.filter(
			(message) => hoursLeftFor(message.createdAt, now) > 0,
		) ?? null;

	const heading =
		visible === null
			? 'Your messages'
			: visible.length === 0
				? 'Nothing spilled yet'
				: `${visible.length} ${visible.length === 1 ? 'spill' : 'spills'}`;

	return (
		<main className="mx-auto w-full max-w-6xl grow px-5 pt-2 pb-20 md:px-8 lg:pt-6">
			<section
				aria-label="Your link"
				className="grid gap-6 rounded-[2rem] bg-white p-5 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-12"
			>
				<div className="min-w-0">
					<h2 className="font-sans text-base font-semibold">
						Your link
					</h2>
					<div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-3">
						<p className="min-w-0 text-xl break-all select-all">
							{profileUrl.replace(/^https?:\/\//, '')}
						</p>
						<Button onClick={copyLink}>Copy link</Button>
					</div>
				</div>
				<label
					className={cn(
						'flex items-center justify-between gap-6',
						isAccepting === null && 'invisible',
					)}
				>
					<span>
						<span className="block font-semibold">
							{isAccepting
								? 'You’re taking messages'
								: 'You’re not taking messages'}
						</span>
						<span className="mt-1 block leading-normal">
							{isAccepting
								? 'Anyone with your link can write to you.'
								: 'Turn this on before you share your link.'}
						</span>
					</span>
					<Switch
						checked={isAccepting ?? false}
						onCheckedChange={changeAccepting}
						disabled={isSwitching || isAccepting === null}
						aria-label="Take messages"
					/>
				</label>
			</section>

			<section className="mt-12 lg:mt-16">
				<div className="flex flex-wrap items-center justify-between gap-4">
					<h1 className="text-5xl md:text-6xl">
						{heading}
					</h1>
					<Button
						variant="outline"
						onClick={refresh}
						disabled={isRefreshing || visible === null}
					>
						{isRefreshing ? 'Checking…' : 'Check for new ones'}
					</Button>
				</div>

				{visible?.length === 0 && (
					<p className="mt-4 max-w-md text-lg leading-normal">
						{isAccepting === false
							? 'Your link is closed. Turn it on above, then share it with friends.'
							: 'Share your link with friends. Their messages show up here for 48 hours.'}
					</p>
				)}

				{visible !== null && visible.length > 0 && (
					<ul className="mt-8 gap-4 md:columns-2">
						{visible.map((message) => (
							<MessageCard
								key={message._id}
								message={message}
								now={now}
								onDelete={deleteMessage}
							/>
						))}
					</ul>
				)}
			</section>
		</main>
	);
}
