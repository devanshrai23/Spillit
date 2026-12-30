'use client';

import { useState } from 'react';
import {
	drynessClass,
	drynessFor,
	LIFESPAN_HOURS,
	timeLeftLabel,
} from '@/lib/drying';
import { cn } from '@/lib/utils';

export function DryingDemo() {
	const [hoursPassed, setHoursPassed] = useState(14);
	const hoursLeft = LIFESPAN_HOURS - hoursPassed;
	const isGone = hoursLeft === 0;

	return (
		<div>
			<div className="grid min-h-44 items-center">
				<div
					className={cn(
						'spill-shape-1 border-2 p-6 transition-[background-color,color,border-color,opacity] duration-300 ease-spill sm:p-8',
						drynessClass[drynessFor(hoursLeft)],
						isGone && 'opacity-0',
					)}
				>
					<p className="text-xl leading-snug sm:text-2xl">
						Your playlist got me through exams.
					</p>
					<p className="mt-3 tabular-nums">
						{timeLeftLabel(hoursLeft)}
					</p>
				</div>
			</div>
			<label htmlFor="hours" className="mt-6 block font-semibold">
				{isGone
					? '48 hours later, it’s gone'
					: `${hoursPassed} ${hoursPassed === 1 ? 'hour' : 'hours'} after it was sent`}
			</label>
			<input
				id="hours"
				type="range"
				min={0}
				max={LIFESPAN_HOURS}
				value={hoursPassed}
				onChange={(event) => setHoursPassed(Number(event.target.value))}
				className="mt-3 h-11 w-full cursor-pointer accent-cherry"
			/>
		</div>
	);
}
