import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';

export default function ProfileNotFound() {
	return (
		<main className="mx-auto w-full max-w-6xl grow px-5 pt-4 pb-16 md:px-8 lg:pt-12">
			<h1 className="max-w-3xl text-5xl md:text-7xl">
				Nobody has this link
			</h1>
			<p className="mt-4 max-w-md text-lg leading-normal">
				Check the spelling with whoever shared it. Capital letters
				count.
			</p>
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
		</main>
	);
}
