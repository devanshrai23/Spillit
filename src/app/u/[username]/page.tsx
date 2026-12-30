import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { buttonVariants } from '@/components/ui/button';
import { getPublicProfile } from '@/lib/profile';
import { SendMessage } from './SendMessage';

type Props = { params: Promise<{ username: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const profile = await getPublicProfile((await params).username);
	if (!profile) return { title: 'Nobody here | Spillit' };

	if (!profile.isAcceptingMessages) {
		return { title: `${profile.username} isn’t taking messages | Spillit` };
	}

	return {
		title: `Tell ${profile.username} something | Spillit`,
		description: `Send ${profile.username} an anonymous message. They won’t see who sent it, and it disappears after 48 hours.`,
	};
}

export default async function PublicProfile({ params }: Props) {
	const profile = await getPublicProfile((await params).username);
	if (!profile) notFound();

	const { username, isAcceptingMessages } = profile;

	return (
		<main className="mx-auto grid w-full max-w-6xl grow grid-cols-1 content-start gap-8 px-5 pt-4 pb-16 md:px-8 lg:grid-cols-2 lg:gap-20 lg:pt-12">
			<div>
				<h1 className="text-5xl wrap-anywhere md:text-7xl">
					{isAcceptingMessages
						? `Tell ${username} something`
						: `${username} isn’t taking messages`}
				</h1>
				<p className="mt-4 max-w-md text-lg leading-normal">
					{isAcceptingMessages
						? 'They won’t see who sent it. It disappears after 48\u00a0hours.'
						: 'They’ve closed their link for now. Try again later.'}
				</p>
				{!isAcceptingMessages && (
					<Link
						href="/sign-up"
						className={buttonVariants({
							variant: 'ink',
							size: 'lg',
							className: 'mt-8',
						})}
					>
						Get your own link
					</Link>
				)}
			</div>
			{isAcceptingMessages && <SendMessage username={username} />}
		</main>
	);
}
