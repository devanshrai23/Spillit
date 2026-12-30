import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';

export default function NotFound() {
	return (
		<main className="mx-auto w-full max-w-6xl grow px-5 pt-4 pb-16 md:px-8 lg:pt-12">
			<h1 className="text-5xl md:text-7xl">This page dried up</h1>
			<p className="mt-4 text-lg leading-normal">
				Or it was never here. Check the address and try again.
			</p>
			<Link
				href="/"
				className={buttonVariants({
					variant: 'ink',
					size: 'lg',
					className: 'mt-8',
				})}
			>
				Go to the homepage
			</Link>
		</main>
	);
}
