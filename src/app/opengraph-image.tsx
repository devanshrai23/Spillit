import { previewSize, renderPreviewImage } from '@/lib/preview-image';

export const alt = 'Spillit: say it before it dries';
export const size = previewSize;
export const contentType = 'image/png';

export default function Image() {
	return renderPreviewImage('Say it before it dries.');
}
