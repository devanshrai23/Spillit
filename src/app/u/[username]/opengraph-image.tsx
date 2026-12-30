import { previewSize, renderPreviewImage } from '@/lib/preview-image';
import { usernameValidation } from '@/schemas/signUpSchema';

export const alt = 'Send an anonymous message on Spillit';
export const size = previewSize;
export const contentType = 'image/png';

export default async function Image({
	params,
}: {
	params: Promise<{ username: string }>;
}) {
	const name = usernameValidation.safeParse((await params).username);
	return renderPreviewImage(
		name.success ? `Tell ${name.data} something` : 'Say it before it dries.',
	);
}
