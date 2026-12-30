import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const previewSize = { width: 1200, height: 630 };

/** The picture that shows up when a Spillit link is shared. */
export async function renderPreviewImage(headline: string) {
	const bagel = await readFile(
		join(process.cwd(), 'assets/BagelFatOne-latin.ttf'),
	);

	return new ImageResponse(
		<div
			style={{
				width: '100%',
				height: '100%',
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'space-between',
				padding: '56px 64px',
				background: '#dce9ee',
				color: '#14213d',
				fontFamily: 'Bagel',
			}}
		>
			<svg
				viewBox="0 0 440 420"
				width="820"
				height="783"
				style={{ position: 'absolute', right: -330, top: -70 }}
			>
				<path
					fill="#d9163a"
					d="M222 22c66-17 143 8 158 70 10 42-14 60 4 98 23 48 20 108-36 132-50 22-86-8-136 5-57 16-129 8-154-44-22-47 14-80 11-125C64 97 129 46 222 22Z"
				/>
				<circle cx="47" cy="78" r="18" fill="#d9163a" />
			</svg>
			<div style={{ display: 'flex', fontSize: 52 }}>spillit</div>
			<div
				style={{
					display: 'flex',
					width: 680,
					fontSize: headline.length > 28 ? 92 : 116,
					lineHeight: 1,
					wordBreak: 'break-word',
				}}
			>
				{headline}
			</div>
		</div>,
		{
			...previewSize,
			fonts: [{ name: 'Bagel', data: bagel, weight: 400, style: 'normal' }],
		},
	);
}
