import { Blob } from '@/components/Blob';

type AccountPageProps = {
	title: string;
	intro: React.ReactNode;
	children: React.ReactNode;
};

/** Shared layout for signing up, logging in and verifying. */
export function AccountPage({ title, intro, children }: AccountPageProps) {
	return (
		<main className="relative grow overflow-hidden">
			<Blob className="absolute top-8 -right-40 hidden w-[46rem] text-cherry lg:block" />
			<div className="relative mx-auto w-full max-w-6xl px-5 pt-4 pb-16 md:px-8 lg:pt-10">
				<div className="w-full max-w-md">
					<h1 className="text-5xl md:text-6xl">
						{title}
					</h1>
					<p className="mt-4 text-lg leading-normal">{intro}</p>
					<div className="mt-8">{children}</div>
				</div>
			</div>
		</main>
	);
}

export const textLink =
	'font-semibold underline underline-offset-4 hover:decoration-2';
