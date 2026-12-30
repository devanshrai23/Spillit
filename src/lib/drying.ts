/** Messages are removed 48 hours after they were sent. */
export const LIFESPAN_HOURS = 48;

const HOUR = 60 * 60 * 1000;

export type Dryness = 'fresh' | 'drying' | 'almost-dry';

export function drynessFor(hoursLeft: number): Dryness {
	if (hoursLeft > 24) return 'fresh';
	if (hoursLeft > 6) return 'drying';
	return 'almost-dry';
}

export function hoursLeftFor(createdAt: Date | string, now: number): number {
	const expires = new Date(createdAt).getTime() + LIFESPAN_HOURS * HOUR;
	return Math.min(LIFESPAN_HOURS, Math.max(0, (expires - now) / HOUR));
}

export function timeLeftLabel(hoursLeft: number): string {
	if (hoursLeft <= 0) return 'Dried up';
	if (hoursLeft < 1) return 'Less than an hour left';
	const hours = Math.floor(hoursLeft);
	return `${hours} ${hours === 1 ? 'hour' : 'hours'} left`;
}

/** Every state has a 2px border, so nothing shifts as a message dries. */
export const drynessClass: Record<Dryness, string> = {
	fresh: 'border-cherry bg-cherry text-white',
	drying: 'border-drying bg-drying text-ink',
	'almost-dry': 'border-cherry bg-transparent text-ink',
};
