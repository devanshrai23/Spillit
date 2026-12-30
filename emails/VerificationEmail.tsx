import {
	Body,
	Button,
	Container,
	Head,
	Heading,
	Html,
	Preview,
	Section,
	Text,
} from '@react-email/components';
import { siteUrl } from '../src/lib/site';

interface VerificationEmailProps {
	username: string;
	otp: string;
}

const font = "'Hanken Grotesk', 'Segoe UI', Helvetica, Arial, sans-serif";
const text = { color: '#14213d', fontSize: '17px', lineHeight: '26px' };

export default function VerificationEmail({
	username,
	otp,
}: VerificationEmailProps) {
	return (
		<Html lang="en" dir="ltr">
			<Head />
			<Preview>{`${otp} is your Spillit code`}</Preview>
			<Body
				style={{
					backgroundColor: '#dce9ee',
					fontFamily: font,
					margin: 0,
					padding: '32px 16px',
				}}
			>
				<Container style={{ maxWidth: '480px' }}>
					<Text
						style={{
							...text,
							fontSize: '26px',
							fontWeight: 800,
							margin: '0 0 24px',
						}}
					>
						spillit
					</Text>
					<Section
						style={{
							backgroundColor: '#ffffff',
							borderRadius: '28px',
							padding: '32px',
						}}
					>
						<Heading
							as="h1"
							style={{
								color: '#14213d',
								fontSize: '30px',
								lineHeight: '34px',
								margin: '0 0 12px',
							}}
						>
							Hi {username}, here’s your code
						</Heading>
						<Text style={{ ...text, margin: '0 0 20px' }}>
							Enter it to confirm your email. It works for one hour.
						</Text>
						<Text
							style={{
								backgroundColor: '#d9163a',
								borderRadius: '34px 26px 40px 22px',
								color: '#ffffff',
								fontSize: '40px',
								fontWeight: 700,
								letterSpacing: '8px',
								lineHeight: '48px',
								margin: '0 0 24px',
								padding: '20px 24px',
								textAlign: 'center',
							}}
						>
							{otp}
						</Text>
						<Button
							href={`${siteUrl}/verify/${encodeURIComponent(username)}`}
							style={{
								backgroundColor: '#14213d',
								borderRadius: '26px',
								color: '#ffffff',
								fontSize: '17px',
								fontWeight: 600,
								padding: '14px 26px',
							}}
						>
							Enter your code
						</Button>
					</Section>
					<Text style={{ ...text, fontSize: '14px', lineHeight: '22px' }}>
						Didn’t sign up for Spillit? You can ignore this email.
					</Text>
				</Container>
			</Body>
		</Html>
	);
}
