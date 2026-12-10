# NOVORA Studio — Landing Page

A premium, production-ready landing page for **NOVORA Studio**, an independent web development studio. Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (subtle animations, reduced-motion aware)
- **Lucide React** (icons)

## Getting Started

Install dependencies:

```bash
npm install
```

Create a local environment file (optional but recommended):

```bash
cp .env.example .env.local
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev     # Start development server
npm run lint    # Run ESLint
npm run build   # Production build
npm run start   # Start production server
```

## Environment Variables

See [`.env.example`](./.env.example) for the full list.

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public site URL used for metadata, sitemap, and robots (e.g. `https://novorastudio.com`). |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Recommended | Contact email displayed on the website. |
| `CONTACT_TO_EMAIL` | For real email delivery | Inbox address that receives project inquiries. |
| `CONTACT_FROM_EMAIL` | For real email delivery | Verified sender address used by Resend. |
| `RESEND_API_KEY` | For real email delivery | Resend API key. |

### Contact form delivery

The contact form includes server-side validation, honeypot + timing spam protection, and basic rate limiting.

- **When email is configured** (`RESEND_API_KEY` + `CONTACT_TO_EMAIL`): inquiries are sent via [Resend](https://resend.com).
- **When email is NOT configured**: the API returns a truthful development-mode response and logs the inquiry on the server. **No message is silently sent.**

To enable real delivery:

1. Create a Resend account and API key.
2. Verify your sending domain in Resend.
3. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in `.env.local` (or your hosting environment).
4. Restart the server.

## Project Structure

```text
app/
  api/contact/route.ts   # Contact form API (validation + email/dev fallback)
  privacy-policy/        # Privacy Policy page
  terms-of-service/      # Terms of Service page
  globals.css            # Global styles & theme tokens
  layout.tsx             # Root layout & metadata
  page.tsx               # Home page composition
  robots.ts              # robots.txt
  sitemap.ts             # sitemap.xml
components/
  Navbar.tsx
  Hero.tsx
  Trust.tsx
  Services.tsx
  Portfolio.tsx
  Process.tsx
  Pricing.tsx
  About.tsx
  FAQ.tsx
  Contact.tsx
  Footer.tsx
  Reveal.tsx
public/
  og-image.svg
```

## Deploy to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Set the environment variables listed above.
4. Deploy.

No special build settings are required (Vercel detects Next.js automatically).

## Notes

- Portfolio items are **demonstration concepts**, clearly labeled on the site.
- Pricing shown is introductory/example pricing; final pricing depends on scope.
- External costs (domain, paid hosting, third-party subscriptions) are not included unless agreed separately.
- The contact email shown on the site is controlled by `NEXT_PUBLIC_CONTACT_EMAIL`.
