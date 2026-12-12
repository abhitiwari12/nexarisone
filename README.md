# NEXARIS Website

A premium dark, responsive corporate website for NEXARIS, built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Homepage architecture

- Hero and primary enquiry call to action
- Solutions organised by business outcome
- Service capability catalogue
- Industries served
- About NEXARIS
- Delivery approach
- Work / project showcase placeholder (no unverified client claims)
- Insights and perspectives
- Contact enquiry form and multi-column footer

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Before launch

1. Confirm that `nexaris.co.in` is controlled by you.
2. Confirm that `hello@nexaris.co.in` is an active inbox.
3. Replace generic social links with official NEXARIS profiles.
4. Connect the enquiry form to a backend/email service if submissions should be stored and sent without relying on the visitor's email application.
5. Add only verified project case studies, testimonials, client logos and company claims.
6. Publish real articles before promoting the Insights section.
7. Configure the Vercel project framework as Next.js and connect the custom domain.

## Deploy to Vercel

Import this GitHub repository into a Vercel project configured for Next.js. Use the repository root as the project root and the default Next.js build settings.
