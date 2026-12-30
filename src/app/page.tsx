import { Blob } from '@/components/Blob';
import { DryingDemo } from '@/components/DryingDemo';
import { StartLink } from '@/components/StartLink';
import { TryIt } from '@/components/TryIt';

const controls = [
	{
		title: 'Close it whenever you like',
		body: 'One switch stops new messages. Your link stays yours, and you can open it again later.',
	},
	{
		title: 'Delete anything, right away',
		body: 'You don’t have to wait 48 hours for a message you never wanted to read.',
	},
	{
		title: 'Only you can read them',
		body: 'Messages land in your private inbox. Nothing is posted on your public page.',
	},
];

export default function Home() {
	return (
		<main className="grow overflow-x-clip">
			<section className="mx-auto grid max-w-6xl items-center gap-4 px-5 pt-6 pb-20 md:px-8 lg:grid-cols-[1.35fr_1fr] lg:pt-10 lg:pb-28">
				<div className="relative z-10">
					<h1 className="text-[clamp(3.25rem,8vw,6.25rem)]">
						Say it before it dries.
					</h1>
					<p className="mt-6 max-w-md text-xl leading-normal">
						Share your link and friends can message you anonymously.
						Every message disappears after 48&nbsp;hours.
					</p>
					<div className="mt-8">
						<StartLink />
					</div>
				</div>
				<div className="relative mx-auto w-full max-w-xl lg:-mr-24 lg:w-[calc(100%+6rem)]">
					<Blob className="w-full text-cherry" />
					<div className="absolute inset-[24%_24%_26%_22%] flex flex-col justify-center text-white">
						<p className="font-heading text-[clamp(1.75rem,7.5vw,2.75rem)] leading-[1.1]">
							You still have my blue hoodie.
						</p>
						<p className="mt-3 text-lg">47 hours left</p>
					</div>
				</div>
			</section>

			<section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:px-8 lg:grid-cols-2 lg:gap-20 lg:py-24">
				<div className="lg:pt-8">
					<h2 className="text-5xl md:text-6xl">
						Go on, spill something
					</h2>
					<p className="mt-5 max-w-md text-lg leading-normal">
						This is what friends see when they open your link. No
						account, no name, just a box and a button. This one is
						for practice, so say what you like.
					</p>
				</div>
				<TryIt />
			</section>

			<section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:px-8 lg:grid-cols-2 lg:gap-20 lg:py-24">
				<div className="lg:order-2 lg:pt-4">
					<h2 className="text-5xl md:text-6xl">
						Bright, then faint, then gone
					</h2>
					<p className="mt-5 max-w-md text-lg leading-normal">
						New messages land in full colour and fade as their time
						runs out, so you know which ones to read first. Drag the
						slider to watch one dry.
					</p>
				</div>
				<DryingDemo />
			</section>

			<section className="mx-auto max-w-6xl px-5 py-16 md:px-8 lg:py-24">
				<h2 className="max-w-2xl text-5xl md:text-6xl">
					Your link, your rules
				</h2>
				<dl className="mt-10 border-t border-ink/25">
					{controls.map((control) => (
						<div
							key={control.title}
							className="grid gap-2 border-b border-ink/25 py-6 md:grid-cols-2 md:gap-10"
						>
							<dt className="text-xl font-semibold">
								{control.title}
							</dt>
							<dd className="max-w-lg text-lg leading-normal">
								{control.body}
							</dd>
						</div>
					))}
				</dl>
			</section>

			<section className="relative mt-16 bg-cherry text-white">
				<svg
					viewBox="0 0 1440 90"
					preserveAspectRatio="none"
					aria-hidden="true"
					className="absolute bottom-[calc(100%-1px)] h-12 w-full text-cherry md:h-20"
					fill="currentColor"
				>
					<path d="M0 90V52c120-42 230-46 340-14s190 44 300 8 210-58 330-22 170 40 270 18 150-30 200-16v64Z" />
				</svg>
				<div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 pt-14 pb-16 md:px-8 md:pt-20 md:pb-24">
					<h2 className="max-w-3xl text-6xl md:text-8xl">
						Somebody has something to tell you
					</h2>
					<StartLink variant="secondary" />
				</div>
				<footer className="mx-auto max-w-6xl px-5 pb-8 md:px-8">
					© {new Date().getFullYear()} Spillit
				</footer>
			</section>
		</main>
	);
}
