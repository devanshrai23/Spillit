'use client';

import { Trash2 } from 'lucide-react';
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import {
	drynessClass,
	drynessFor,
	hoursLeftFor,
	timeLeftLabel,
} from '@/lib/drying';
import { cn } from '@/lib/utils';

export type InboxMessage = {
	_id: string;
	content: string;
	createdAt: string;
};

type MessageCardProps = {
	message: InboxMessage;
	now: number;
	onDelete: (messageId: string) => void;
};

const shapes = ['spill-shape-1', 'spill-shape-2', 'spill-shape-3'];

export function MessageCard({ message, now, onDelete }: MessageCardProps) {
	const hoursLeft = hoursLeftFor(message.createdAt, now);
	// Taken from the id, so a message keeps its shape when others are deleted
	const shape = shapes[parseInt(message._id.slice(-2), 16) % shapes.length];

	return (
		<li
			className={cn(
				'mb-4 break-inside-avoid border-2 py-5 pr-4 pl-6',
				shape,
				drynessClass[drynessFor(hoursLeft)],
			)}
		>
			<p className="pt-1 pr-2 text-xl leading-snug wrap-anywhere whitespace-pre-wrap">
				{message.content}
			</p>
			<div className="mt-3 flex items-center justify-between gap-4">
				<time
					dateTime={message.createdAt}
					title={new Date(message.createdAt).toLocaleString()}
					className="tabular-nums"
				>
					{timeLeftLabel(hoursLeft)}
				</time>
				<AlertDialog>
					<AlertDialogTrigger
						render={
							<Button
								variant="ghost"
								size="icon"
								aria-label="Delete message"
								className="focus-visible:ring-current focus-visible:ring-offset-0"
							>
								<Trash2 aria-hidden="true" className="size-5" />
							</Button>
						}
					/>
					<AlertDialogContent>
						<AlertDialogHeader>
							<AlertDialogTitle>
								Delete this message?
							</AlertDialogTitle>
							<AlertDialogDescription>
								You won’t be able to get it back.
							</AlertDialogDescription>
						</AlertDialogHeader>
						<AlertDialogFooter>
							<AlertDialogCancel>Keep it</AlertDialogCancel>
							<AlertDialogAction
								variant="destructive"
								onClick={() => onDelete(message._id)}
							>
								Delete
							</AlertDialogAction>
						</AlertDialogFooter>
					</AlertDialogContent>
				</AlertDialog>
			</div>
		</li>
	);
}
