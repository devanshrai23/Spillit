import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import AuthProvider from '@/context/AuthProvider';
import Navbar from '@/components/Navbar';
import { Toaster } from '@/components/ui/toast';
import { siteUrl } from '@/lib/site';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

// Stored in the repo so builds never depend on reaching Google Fonts
const bagel = localFont({
	src: '../../assets/BagelFatOne-latin.woff2',
	variable: '--font-bagel',
	weight: '400',
});

const hanken = localFont({
	src: '../../assets/HankenGrotesk-latin.woff2',
	variable: '--font-hanken',
	weight: '100 900',
});

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: 'Spillit: anonymous messages that dry up in 48 hours',
	description:
		'Share your link and let friends message you anonymously. Every message disappears after 48 hours.',
};

export const viewport: Viewport = {
	themeColor: '#dce9ee',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${bagel.variable} ${hanken.variable} h-full antialiased`}
		>
			<body className="flex min-h-full flex-col">
				<AuthProvider>
					<Navbar />
					{children}
					<Toaster />
				</AuthProvider>
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
