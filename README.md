# Hamza Portfolio

Personal portfolio site for Hamza Ali, built with **Next.js (App Router)**, TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Scripts

- `npm run dev` — start the Next.js dev server
- `npm run build` — production build
- `npm run start` — serve the production build (run `build` first)
- `npm run lint` — run ESLint

## Project structure

- `app/` — Next.js App Router: route segments (`/`, `/about`, `/projects`, `/experience`, `/contact`),
  the root layout, and the `api/contact` route handler.
- `src/views/` — the page bodies rendered by each route.
- `src/components/` — UI, layout, home, and about components.
- `src/data/resume.ts` — profile, experience, education, skills, and projects data.
- `public/` — fonts, favicon, and project/profile images.

## Contact form (email)

The contact form posts to `app/api/contact/route.ts`, which sends email via [Resend](https://resend.com).
To enable it:

1. Create a free Resend account and an API key at https://resend.com/api-keys.
2. Copy `.env.example` to `.env.local` and fill in the values:

   ```env
   RESEND_API_KEY=your_key_here
   CONTACT_TO_EMAIL=hamzavarin@gmail.com
   CONTACT_FROM_EMAIL=Hamza Portfolio <onboarding@resend.dev>
   ```

   - `CONTACT_FROM_EMAIL` can use `onboarding@resend.dev` for testing. To send from your own
     domain, verify it in Resend first.
3. Restart the dev server.

Until `RESEND_API_KEY` is set, the form validates input and returns a friendly
"email service is not configured" message instead of sending.
