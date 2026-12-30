'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import { Button, buttonVariants } from '@/components/ui/button';

export default function Navbar() {
	const { data: session, status } = useSession();
	const pathname = usePathname();
	const hideLogin =
		pathname.startsWith('/sign-') ||
		pathname.startsWith('/verify') ||
		pathname.startsWith('/u/');

	return (
		<header className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
			<Link href="/" className="font-heading text-3xl leading-none">
				spillit
			</Link>
			{session ? (
				<nav className="flex items-center gap-1">
					{pathname !== '/dashboard' && (
						<Link
							href="/dashboard"
							className={buttonVariants({ variant: 'ghost' })}
						>
							Your messages
						</Link>
					)}
					<Button
						variant="ghost"
						onClick={() => signOut({ callbackUrl: '/' })}
					>
						Log out
					</Button>
				</nav>
			) : (
				status !== 'loading' &&
				!hideLogin && (
					<nav>
						<Link
							href="/sign-in"
							className={buttonVariants({ variant: 'ghost' })}
						>
							Log in
						</Link>
					</nav>
				)
			)}
		</header>
	);
}
