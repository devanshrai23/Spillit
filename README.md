# Spillit

Anonymous messages that dry up in 48 hours. Share your link, friends tell you things without giving their name, and every message fades and disappears after two days.

**[www.spillit.in](https://www.spillit.in)**

[![Spillit: say it before it dries](https://www.spillit.in/opengraph-image)](https://www.spillit.in)

## What it does

- **Anonymous messages:** anyone with your link can write to you, with no account needed.
- **Messages that dry up:** a new message is bright red, fades to pink, then becomes an outline as its 48 hours run out.
- **An inbox you control:** close your link with one switch, or delete any message straight away.
- **Suggested questions:** Google Gemini offers something to ask when a friend is stuck.
- **Verified accounts:** new accounts confirm their email with a 6-digit code.
- **Link previews:** each profile gets its own picture when its link is shared.

New accounts start with messages switched off. Turn them on from the dashboard before sharing your link.

## Built with

| Part | Tools |
| --- | --- |
| App | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, Base UI, shadcn/ui |
| Data | MongoDB, Mongoose |
| Accounts | NextAuth.js 4, bcrypt |
| Forms | React Hook Form, Zod |
| Email | Resend, React Email |
| Suggested questions | AI SDK, Google Gemini |
| Hosting | Vercel |

## Run it locally

You need Node.js 20.9 or newer, a [MongoDB](https://www.mongodb.com/atlas) database, a [Resend](https://resend.com) API key and a [Gemini](https://aistudio.google.com) API key.

```bash
git clone https://github.com/devanshrai23/Spillit.git
cd Spillit
npm install
cp .env.example .env
```

Fill in `.env`, then start the app:

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000).

| Variable | What it's for |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `NEXTAUTH_SECRET` | Signs login sessions. Use a long random string |
| `NEXTAUTH_URL` | Address of the site, used by NextAuth, email links and link previews |
| `RESEND_API_KEY` | Sends verification emails |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Suggests questions |

Verification emails are sent from `noreply@mail.spillit.in`. To run your own copy, change the sender in `src/helpers/sendVerificationEmail.ts` to a domain you have verified in Resend. Keep the `react-email` package even though no file imports it: Resend uses part of it to build the email.

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm start` | Run the production build |
| `npm run lint` | Check the code with ESLint |

## Project layout

```text
assets/            Fonts and their licences
emails/            Verification email
src/
  app/             Pages, server actions and API routes
    api/           Accounts and messages
    dashboard/     Private inbox
    u/[username]/  Public message page and its link preview
  components/      Page components, with basic controls in ui/
  helpers/         Sending email
  lib/             Database, profiles, message ageing, preview images
  model/           Mongoose models
  schemas/         Zod validation rules
```

## If something isn't working

**Sign-up, login and messages all return server errors.** The database is probably unreachable. MongoDB Atlas pauses free clusters after a long quiet spell: open the cluster in Atlas, press **Resume** and wait for it to finish.

## Licence

The code is MIT licensed. The fonts in `assets/` use the SIL Open Font License.
