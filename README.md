# The Eternity Registry — site handover notes

Premium one-page BioTech / Longevity site built with React, Vite and Tailwind CSS v4. The Vite configuration uses `vite-plugin-singlefile` to inline the application assets into `dist/index.html`.

## Update website content

Edit the default copy and links in `src/content.ts`, then rebuild and redeploy. Set `links.briefing` to the Telegram URL or corporate email link used by the VIP “Request Private Briefing” button. If it is blank, the button falls back to `links.telegram`, then `links.email`. The public website does not expose Content Studio, Edit Site Text, or public editing controls.

Payment is not connected until a real payment-provider URL is entered in the `links` configuration in `src/content.ts`. Do not accept contributions until the destination and payment flow have been tested.

## Build and publish

Requirements: Node.js 20.19+ (or a current Node 22 release) and npm.

```bash
npm ci
npm run build
npm run preview
```

The production output directory is `dist`. The site is a static frontend; it does not require a Node server at runtime.

For HostingVibe use:

- Build command: `npm run build`
- Output directory: `dist`
- Node.js: 20.19+ or 22.12+

The legal pages use hash routes (`/#/terms`, `/#/privacy`, `/#/refunds`) and do not require server-side rewrites.

## Before launch

- Connect and test a real payment provider.
- Add the final domain to canonical and social metadata after the domain is known.
- Create and publish a sitemap using the final live domain.
- Add only verified contact and social links.
- The hero vial image is AI-generated product-style artwork with straight cylindrical glass vials and clear liquid; it is not a documentary photograph. Replace it with a licensed laboratory photograph if documentary photographic authenticity is required.
- Review legal and scientific claims before publishing.

## Secure admin panel (Supabase)

The admin panel is available at `https://YOUR-SITE/#/admin`. It uses Supabase Auth (email + password), an explicit `admin_users` allow-list and Row Level Security. The public website reads shared content from Supabase and falls back to bundled defaults if the service is not configured or available.

### One-time setup

1. Create a Supabase project (the free plan is sufficient to start).
2. In Supabase **Authentication → Users**, create the administrator using an email and strong password. Disable public sign-ups in Authentication settings.
3. Open `supabase/setup.sql`, replace `YOUR_AUTH_USER_UUID` with that user's UUID, and run it in **SQL Editor**.
4. The supplied `.env` file is preconfigured with this project's Project URL and publishable key. For HostingVibe, add the same values as build environment variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (or upload/build with the included `.env` file if the platform supports it). Never put the Supabase `service_role` key in this website.
5. Rebuild and deploy. Open `/#/admin` and sign in with the administrator email and password.

### What can be edited

- USDT TRC20 / ERC20, BTC and ETH wallet addresses;
- payment URL, Telegram, e-mail and private briefing URL;
- organization name and branding labels;
- all existing website content, FAQ, roadmap, access tiers and legal text through the full JSON editor;
- upload images/files to the public `site-assets` Storage bucket. The uploaded URL is copied to clipboard for insertion into the relevant content field.

Changes saved in the panel are shared by all site visitors. Existing browser-local edits are not the shared source of truth.

### Security notes

The frontend contains only the Supabase publishable/anon key. Content writes and file uploads are checked by database/storage RLS policies and the `admin_users` allow-list. Do not share the admin password. If it is compromised, change it in Supabase Authentication. Keep a separate backup of important content because the Supabase Free plan does not include automatic backups.
