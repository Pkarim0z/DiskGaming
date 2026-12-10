# DiskGaming — Phase 7 (launch-readiness groundwork)

This phase adds launch-readiness improvements on top of Phase 6.

## Added
- Basic HTTP security headers via `next.config.ts` (frame denial, MIME sniffing protection, referrer policy, permissions policy, disable Next powered-by header).
- SEO metadata and Open Graph defaults in `app/layout.tsx`.
- Dynamic `robots.txt` rules (`app/robots.ts`); admin and API paths are disallowed for crawlers (this is **not** access control).
- Dynamic `sitemap.xml` for static catalogue routes and demo game/product details (`app/sitemap.ts`).
- Custom not-found and error pages.
- Removed the unimplemented `/admin` navigation link from homepage.
- Launch checklist, backup guidance and audit notes below.

## Environment setup
Copy `.env.example` to `.env.local` and set:

```env
NEXT_PUBLIC_DISKGAMING_WHATSAPP_NUMBER=243XXXXXXXXX
NEXT_PUBLIC_CDF_PER_USD=2800
NEXT_PUBLIC_SITE_URL=https://your-real-domain.example
```

Replace placeholders with your real values. Do not commit `.env.local`.

## Run / verify locally

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

Open the local site and manually verify navigation, detail pages, language/currency controls, WhatsApp buttons, mobile layout, and missing-page/error handling.

## Security: before production
- **No verified admin authentication or database-connected management is present in this starter package.** Do not expose an admin interface or accept uploads until authentication, authorization, validation and storage rules are implemented and tested.
- Apply Supabase migrations in a controlled environment; review every RLS policy and test access with anonymous, authenticated non-admin and admin accounts.
- Never expose Supabase service-role keys or other secrets in `NEXT_PUBLIC_*` variables or client code.
- Validate all data on the server; sanitize/validate uploads (type, size, content), use private storage where appropriate and avoid executable uploads.
- Review dependency alerts (`npm audit`), update dependencies and use lockfiles.
- Security headers here are a starting point, not a full security policy. Consider a carefully tested Content Security Policy and HSTS once deployment is HTTPS-only.

## Backups
- Back up Supabase database (if connected), uploaded assets, and configuration separately.
- Use provider-managed backups/PITR if available for the chosen plan; export periodically and store encrypted copies in a separate account/location.
- Keep a dated copy of the deployment source/commit and migration files.
- Test restore procedures rather than only checking that backup files exist.

## SEO
- Set `NEXT_PUBLIC_SITE_URL` to the canonical deployed domain; otherwise sitemap and robots metadata use the placeholder `https://example.com`.
- Submit `/sitemap.xml` to Google Search Console and Bing Webmaster Tools after launch.
- Add unique metadata per game/product page and verify canonical URLs, social preview imagery, indexability and content quality.

## Performance checklist
- Optimize images and avoid oversized source images; use Next image optimization where practical.
- Test mobile layout and network throttling; monitor Core Web Vitals.
- Keep pages lightweight and minimize client-side code.
- Configure caching/CDN and uptime monitoring with the deployment provider.

## Launch checklist
- [ ] Real domain and HTTPS configured.
- [ ] WhatsApp number tested from desktop and mobile.
- [ ] Exchange rate reviewed and labeled as indicative.
- [ ] Product/game content, prices, availability and image rights verified.
- [ ] Admin/authentication/RLS reviewed (do not launch admin functions before this).
- [ ] Backup and restore test completed.
- [ ] Build and TypeScript check pass on deployment.
- [ ] Mobile accessibility and keyboard navigation checked.
- [ ] Search engine sitemap submitted and analytics/privacy choices reviewed.
- [ ] Rollback procedure and deployment version recorded.

## Current limitations
The catalogue remains sample/static data; Supabase integration, admin CRUD, live inventory, checkout/payment and production backup operations are not connected or verified. No external production deployment was performed in this phase.
