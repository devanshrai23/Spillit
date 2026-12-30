'use client';

import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { buttonVariants } from '@/components/ui/button';

export function StartLink({
	variant = 'ink',
}: {
	variant?: 'ink' | 'secondary';
}) {
	const { data: session } = useSession();

	return (
		<Link
			href={session ? '/dashboard' : '/sign-up'}
			className={buttonVariants({ variant, size: 'lg' })}
		>
			{session ? 'See your messages' : 'Get your link'}
		</Link>
	);
}
