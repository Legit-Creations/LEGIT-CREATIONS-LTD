# Legit Creations Ltd.

Official website for **LEGIT CREATIONS LTD**, a West African technology company focused on digital product engineering, commerce solutions, and intelligent systems.

**Website:** https://www.legitcreations.com.ng  
**Tagline:** Performance is the Product  
**Primary conversion path:** https://www.legitcreations.com.ng/contact

---

## About the company

Legit Creations Ltd. helps businesses translate ideas and operational requirements into useful digital products and dependable technology systems. The company works across product development, digital commerce, and business process integration.

The website communicates three core service areas:

1. **Digital Product Engineering** — designing and developing websites, applications, and custom digital products around business requirements.
2. **Commerce Solutions** — building digital commerce experiences, storefronts, catalogues, and supporting customer journeys.
3. **Intelligent Systems & Automation** — integrating AI capabilities, automating workflows, and connecting business systems and processes.

The company operates from Nigeria and serves businesses across West Africa.

## Website experience

The homepage is a complete, section-based company website. Its main content areas are:

- **Hero** — introduces the company and its performance-led positioning.
- **Services** — presents the three core service pillars and links to their detailed pages.
- **Projects** — showcases selected client work and project context, including the Eagles' Market Consults case study.
- **Industries We Serve** — explains how LGC's capabilities apply across retail and e-commerce, financial services, logistics and supply chain, healthcare and wellness, real estate and property, and professional services.
- **Contact** — provides the enquiry form and the primary route for requesting a quote.

### Service routes

The services hub is available at `/services`. Each service also has a dedicated detail route:

- `/services/digital-product-engineering`
- `/services/commerce-solutions`
- `/services/intelligent-systems-automation`

The dedicated service pages are generated from the shared service data in `src/data/services.ts`, helping keep service names, summaries, and inquiry options consistent.

### Contact workflow

The contact page submits enquiries to the `/api/contact` route. The server validates the submitted fields, applies request-origin and body-size checks, and sends valid enquiries through Resend.

A configured `RESEND_API_KEY` is required for email delivery. If the email service is not configured or delivery fails, the API returns an error response rather than reporting a successful delivery.

## Technology

| Area | Technology |
|---|---|
| Web framework | Next.js 16 |
| UI | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Motion | Framer Motion |
| Icons | Lucide React |
| Email delivery | Resend |
| Hosting and deployment | Vercel |
| Analytics | Vercel Analytics and Speed Insights |

The project uses the Next.js App Router. Server-rendered and statically generated routes are used where appropriate, with client-side code reserved for interactive experiences.

## Repository layout

The main application code lives in `src/`:

```text
src/
├── app/
│   ├── api/
│   │   └── contact/
│   ├── services/
│   │   └── [slug]/
│   ├── contact/
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── config/
│   └── branding.ts
├── data/
│   └── services.ts
└── lib/
    └── contact-validation.ts

public/                 Static assets
tests/                  Automated tests
next.config.ts          Next.js and security-header configuration
package.json            Dependencies and project scripts
```

This is a high-level map of the main application areas, not an exhaustive listing of every file.

### Important implementation modules

- `src/config/branding.ts` — central company identity, site URL, logo paths, social profiles, regulatory identifiers, and organization structured data.
- `src/data/services.ts` — shared service definitions and inquiry options used by the services experience and contact workflow.
- `src/lib/contact-validation.ts` — contact payload validation and HTML escaping helpers.
- `src/app/api/contact/route.ts` — server-side contact submission and Resend integration.
- `next.config.ts` — Next.js configuration, image handling, and response security headers.

## Local development

### Requirements

- Node.js compatible with the project's Next.js version (Node.js 20.9 or later).
- pnpm. The repository declares its package manager version in `package.json`.

### Install dependencies

```bash
pnpm install
```

### Run the development server

```bash
pnpm dev
```

Open http://localhost:3000.

### Available scripts

| Command | Purpose |
|---|---|
| `pnpm dev` | Start the local development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Run the production server |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run the TypeScript compiler without emitting files |
| `pnpm test` | Run the Node.js test suite |

Run the checks before proposing or merging changes:

```bash
pnpm test
pnpm lint
pnpm typecheck
pnpm build
```

## Environment variables

Create a local `.env.local` file in the project root. Do not commit secrets.

```env
NEXT_PUBLIC_SITE_URL=https://www.legitcreations.com.ng
RESEND_API_KEY=your_resend_api_key
```

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical site origin used when generating absolute site and metadata URLs. |
| `RESEND_API_KEY` | Required for contact email delivery | Authenticates the server-side Resend email client. |

The contact route uses the configured company email address as its recipient. Keep API credentials in the deployment environment or local environment file; never expose them in client-side code.

## Brand and company information

- **Legal name:** LEGIT CREATIONS LTD
- **Brand name:** Legit Creations
- **Tagline:** Performance is the Product
- **RC number:** 9721319
- **SMEDAN SUID:** SUID-1525-5384-6931-3100
- **Website:** https://www.legitcreations.com.ng
- **Email:** legitcre@legitcreations.com.ng
- **Telegram:** https://t.me/legitcreationsltd
- **X:** https://x.com/legitcreations_
- **YouTube:** https://youtube.com/@legitcreationsltd
- **TikTok:** https://www.tiktok.com/@legitcreationsltd

Company identity and public-facing brand configuration are maintained centrally in `src/config/branding.ts`. Update that source when approved company details or brand assets change.

## Security and operational notes

- The contact API validates input on the server; client-side validation alone is not trusted.
- Contact request bodies are limited to 12 KB while the request stream is read.
- The API checks a supplied request `Origin` against the request host.
- User-provided content is escaped before it is inserted into the HTML email.
- The project configures a Content Security Policy and additional browser security headers in `next.config.ts`.
- Only required public assets and approved external image hosts should be added to the relevant image and Content Security Policy allowlists.
- Never commit API keys, access tokens, private credentials, or production environment files.

## Testing and quality

Automated tests are located in `tests/`. They cover core contact validation and branding behavior. The project also provides separate lint, type-check, and production-build scripts.

A successful deployment build is useful evidence that the application compiles, but it does not replace running the complete test, lint, and type-check commands.

## Deployment

The website is deployed through Vercel and connected to the GitHub repository.

Primary production domain: https://www.legitcreations.com.ng

The apex domain `legitcreations.com.ng` permanently redirects to the `www` hostname.

Use a preview branch to review changes before merging them into the production branch. Confirm the preview deployment and run the project's checks before promoting changes to production.

## Contributing and change workflow

1. Start from the current production branch.
2. Create a focused feature or fix branch.
3. Keep changes scoped to the issue being addressed.
4. Run tests, lint, type checks, and a production build where the environment allows.
5. Review the Vercel preview on desktop and mobile.
6. Merge to the production branch only after review and approval.

Avoid introducing unnecessary dependencies, duplicating shared company or service data, or adding client-side JavaScript where a server-rendered implementation is sufficient.

## License

This repository includes an MIT license. See `LICENSE` for the applicable terms.