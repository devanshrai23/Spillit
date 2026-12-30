/** Outline of the spill, centred on 220,210. Everything within 130 units is solid. */
export const BLOB_PATH =
	'M222 22c66-17 143 8 158 70 10 42-14 60 4 98 23 48 20 108-36 132-50 22-86-8-136 5-57 16-129 8-154-44-22-47 14-80 11-125C64 97 129 46 222 22Z';
export const BLOB_SOLID_RADIUS = 130;

/** The spill itself. Decorative, so it is hidden from screen readers. */
export function Blob({ className }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 440 420"
			aria-hidden="true"
			className={className}
			fill="currentColor"
		>
			<path d={BLOB_PATH} />
			<ellipse cx="47" cy="78" rx="21" ry="17" />
			<circle cx="96" cy="33" r="9" />
			<ellipse cx="386" cy="378" rx="26" ry="21" />
			<circle cx="334" cy="396" r="8" />
		</svg>
	);
}
