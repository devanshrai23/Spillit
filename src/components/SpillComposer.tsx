'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { BLOB_PATH, BLOB_SOLID_RADIUS } from '@/components/Blob';
import { Button } from '@/components/ui/button';
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { messageSchema } from '@/schemas/messageSchema';
import { cn } from '@/lib/utils';

const MAX_LENGTH = 300;

type SpillComposerProps = {
	label: string;
	questions: string[];
	/** Resolve to send. Throw an Error with a readable message to stay on the form. */
	onSend: (content: string) => Promise<void>;
	sentNote: string;
	/** Fetches new questions. Leave out to keep the ones given. */
	onMoreQuestions?: () => Promise<void>;
	defaultContent?: string;
	/** Shown beside "Send another" once a message is sent. */
	afterSend?: React.ReactNode;
	className?: string;
};

export function SpillComposer({
	label,
	questions,
	onSend,
	sentNote,
	onMoreQuestions,
	defaultContent = '',
	afterSend,
	className,
}: SpillComposerProps) {
	const sentRef = useRef<HTMLParagraphElement>(null);
	const [sent, setSent] = useState<string | null>(null);
	const [flood, setFlood] = useState({ x: 0, y: 0, scale: 1 });
	const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);

	const form = useForm<z.infer<typeof messageSchema>>({
		resolver: zodResolver(messageSchema),
		defaultValues: { content: defaultContent },
	});
	const content = useWatch({ control: form.control, name: 'content' });
	const { isSubmitting, errors } = form.formState;

	useEffect(() => {
		if (sent) sentRef.current?.focus({ preventScroll: true });
	}, [sent]);

	const onSubmit = async (
		data: z.infer<typeof messageSchema>,
		event?: React.BaseSyntheticEvent,
	) => {
		const card = (event?.target as HTMLElement | undefined)?.closest<HTMLElement>(
			'[data-composer]',
		);
		try {
			await onSend(data.content);
			if (card) {
				// Starts at the button and grows until it covers the far corner
				setFlood({
					x: card.offsetWidth / 2,
					y: card.offsetHeight - 56,
					scale:
						Math.hypot(card.offsetWidth, card.offsetHeight) /
						BLOB_SOLID_RADIUS,
				});
			}
			setSent(data.content);
		} catch (error) {
			form.setError('root', {
				message:
					error instanceof Error
						? error.message
						: 'Your message didn’t send. Try again.',
			});
		}
	};

	const writeAnother = () => {
		setSent(null);
		form.reset({ content: '' });
		requestAnimationFrame(() => form.setFocus('content'));
	};

	const loadQuestions = async () => {
		setIsLoadingQuestions(true);
		await onMoreQuestions?.();
		setIsLoadingQuestions(false);
	};

	return (
		<div
			data-composer
			className={cn(
				'relative isolate overflow-hidden rounded-[2rem] bg-white p-5 sm:p-8',
				className,
			)}
		>
			<div inert={sent !== null}>
				<Form {...form}>
					<form onSubmit={form.handleSubmit(onSubmit)} noValidate>
						<FormField
							control={form.control}
							name="content"
							render={({ field }) => (
								<FormItem>
									<FormLabel>{label}</FormLabel>
									<FormControl>
										<Textarea
											placeholder="Say the thing"
											maxLength={MAX_LENGTH}
											className="min-h-40 resize-none"
											{...field}
										/>
									</FormControl>
									<div className="flex items-start justify-between gap-4 text-sm">
										<div aria-live="polite">
											<FormMessage />
											{errors.root && (
												<p className="font-medium text-destructive">
													{errors.root.message}
												</p>
											)}
										</div>
										<span className="shrink-0 text-muted-foreground tabular-nums">
											{content.length} of {MAX_LENGTH}
										</span>
									</div>
								</FormItem>
							)}
						/>

						<fieldset className="mt-5">
							<legend className="font-semibold">
								Stuck? Start with a question
							</legend>
							<ul
								className={cn(
									'mt-2 divide-y transition-opacity duration-150',
									isLoadingQuestions && 'opacity-50',
								)}
							>
								{questions.map((question) => (
									<li key={question}>
										<button
											type="button"
											onClick={() =>
												form.setValue('content', question, {
													shouldValidate: true,
												})
											}
											className="w-full rounded-md py-3 text-left leading-snug underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring"
										>
											{question}
										</button>
									</li>
								))}
							</ul>
							{onMoreQuestions && (
								<Button
									type="button"
									variant="outline"
									size="sm"
									className="mt-3"
									disabled={isLoadingQuestions}
									onClick={loadQuestions}
								>
									{isLoadingQuestions
										? 'Thinking of some…'
										: 'Show me different ones'}
								</Button>
							)}
						</fieldset>

						<Button
							type="submit"
							size="lg"
							className="mt-6 w-full"
							disabled={isSubmitting}
						>
							{isSubmitting ? 'Spilling…' : 'Spill it'}
						</Button>
					</form>
				</Form>
			</div>

			<svg
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 size-full text-cherry"
			>
				<g transform={`translate(${flood.x} ${flood.y})`}>
					<g
						style={{
							transform:
								sent !== null
									? `scale(${flood.scale}) rotate(50deg)`
									: 'scale(0)',
						}}
						className={cn(
							sent !== null &&
								'transition-transform duration-1000 ease-spill',
						)}
					>
						<path
							d={BLOB_PATH}
							transform="translate(-220 -210)"
							fill="currentColor"
						/>
					</g>
				</g>
			</svg>

			{sent !== null && (
				<div className="absolute inset-0 flex animate-in flex-col justify-between gap-6 overflow-y-auto p-6 text-white delay-300 duration-300 fill-mode-both fade-in-0 sm:p-8">
					<p
						ref={sentRef}
						tabIndex={-1}
						className={cn(
							'my-auto font-heading leading-tight wrap-anywhere outline-none',
							sent.length > 140
								? 'text-2xl'
								: 'text-3xl sm:text-4xl',
						)}
					>
						{sent}
					</p>
					<div>
						<p className="text-lg">{sentNote}</p>
						<div className="mt-4 flex flex-wrap gap-3">
							<Button variant="secondary" onClick={writeAnother}>
								Send another
							</Button>
							{afterSend}
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
