/** Public address of the site, used in emails and link previews. */
export const siteUrl =
	process.env.NEXTAUTH_URL ??
	(process.env.NODE_ENV === 'production'
		? 'https://www.spillit.in'
		: 'http://localhost:3000');
