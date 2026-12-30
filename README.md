# Muscle Flex Fitness Club Web App

A full-stack marketing website, lead capture system, and administrative portal for **Muscle Flex Fitness Club** (Dadar West, Mumbai), built with TanStack Start, React 19, TypeScript, Supabase, and Tailwind CSS v4.

The app serves a server-rendered public landing page (`/`) with lead capture and WhatsApp handoff, alongside a session-authenticated Admin Portal (`/admin`) backed by custom TanStack Start server middleware and Supabase.

## Features

### Public Landing Page (`/`)

- **Responsive Sticky Navigation (`Nav`)**: Scroll-aware frosted-glass header with brand logo, smooth section anchor links (`Home`, `About`, `Membership`, `Services`, `Gallery`, `Testimonials`, `FAQ`, `Contact`), a direct link to the `/admin` portal, click-to-call button, and an animated mobile menu drawer.
- **Hero Section (`Hero`)**: Full-screen hero banner with gym photography, headline, Dadar West location tag, `Join Today` and `Call Now` CTAs, and animated scroll indicator.
- **Club Highlights (`Stats`)**: 4-column metrics strip (`100% Modern Equipment`, `Pro Coaching`, `8+ Programs`, `★★★★★ Satisfaction`).
- **About Section (`About`)**: Club overview, cardio zone imagery with glass overlay card, and key facility highlights (pro-grade strength equipment, personalised coaching, functional & cardio zones, clean changing & sauna rooms).
- **Training Programs (`Services`)**: 6-card service showcase covering Strength Training, Weight Loss Programs, Muscle Building, Cardio Fitness, Personal Training, and Functional Fitness.
- **Membership Plans (`Membership`)**: 3 membership tiers (`Monthly`, featured `Quarterly`, and `Annual`) with plan features and enquiry CTAs linking to the contact form.
- **Offers & Promotions (`OffersSection`, `OfferCard`, `CountdownTimer`, `OfferPopup`)**:
  - Dedicated `#offers` section rendering all active Supabase-backed offers ordered by configured priority (ties broken by sooner expiry).
  - Distinct visual styling for `Regular` vs `Festival` promotions, live `Days : Hrs : Min : Sec` countdown timers, IST (`Asia/Kolkata`) expiry display, and an automatic empty state when no offers are active.
  - Promotional popup (`OfferPopup`) appearing ~1.8s after opening the website for the highest-priority active offer, staying dismissed during that page visit once closed and reappearing on a fresh site visit.
  - Persistent bottom-left live offer counter (`FloatingOfferCounter`) prioritizing the currently active `Festival` offer (falling back to the active `Regular` offer if none is running), with minimize/expand and quick **Claim Now** actions.
  - Clicking **Claim Offer** scrolls to the `#contact` enquiry form, preselects the offer, and associates `offer_id` on submission.
- **Facility Gallery (`Gallery`, `GalleryLightbox`)**: Dynamic Supabase-backed asymmetric bento grid preserving the 4-column layout (capped at a maximum of 8 visible published photos), lazy loading, hover captions, empty state, and a full-screen lightbox with previous/next and keyboard navigation.
- **Member Testimonials (`Testimonials`)**: 5-star member review cards.
- **Interactive FAQ (`FAQ`)**: Expandable accordion covering club location, beginner guidance, membership plans, personal training, and operating hours.
- **Contact & Lead Capture (`Contact`)**:
  - Click-to-call phone link, WhatsApp chat link (`+91 84528 89762`), email (`muscleflexfc@gmail.com`), Instagram (`@muscleflexfc`), street address, operating hours (`Mon–Sat 5:30 AM – 12:00 AM`, `Sun 10:00 AM – 4:00 PM`), and an embedded Google Maps `iframe`.
  - Enquiry form (`full_name`, `email`, `phone`, `preferred_plan`, `message`) with shared Zod validation (`leadFormSchema`), inline field errors, loading states, and Sonner toast feedback.
  - Hidden honeypot field (`website` / `honeypot`) for spam protection.
  - Automatic capture of attribution metadata (`source`, `page_url`, `referrer`, `utm_source`, `utm_medium`, `utm_campaign`).
- **Footer & Floating WhatsApp (`Footer`, `FloatingWhatsApp`)**: Multi-column footer with brand logo fallback SVG, quick links, contact details, hours, social links, and a persistent floating WhatsApp chat button.
- **Scroll Reveal & Defensive Media**: `IntersectionObserver`-driven `.reveal` animations (`useReveal`) and `SafeImage` fallback handling for images.
- **SEO & Structured Data**: Open Graph tags, Twitter Card metadata, canonical link, `public/robots.txt`, and `HealthClub` JSON-LD schema on `/`.

### Admin Portal (`/admin`)

- **Authenticated Access (`noindex, nofollow`)**: Protected by a sign-in screen backed by encrypted HTTP-only session cookies (`admin_session`).
- **Leads Control Center (`Leads Management` tab)**:
  - **Live Analytics Cards**: Real-time counts for Total Submissions, New Leads, In Progress / Contacted, and Archived / Success.
  - **Search & Status Filtering**: Live search across name, email, phone, and preferred plan, plus status filter tabs (`All Leads`, `New`, `Contacted`, `Archived`).
  - **Leads Table**: Displays submission timestamp, source, contact details, color-coded preferred plan badge, inline status `<select>` updates, detail inspection trigger, and permanent lead deletion with confirmation.
  - **Lead Inspection Modal**: Full enquiry view showing lead ID, clickable `mailto:` and `tel:` links, complete user message, acquisition data (lead source, page referrer, enquiry page URL), and UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`), plus inline status updates and delete controls.
- **Offers Management (`Offers Management` tab)**:
  - Create, edit, and delete (with confirmation dialog) `Regular` and `Festival` offers supporting `Percentage`, `Fixed Amount`, and `Custom Benefit` discount types.
  - Schedule start/expiry timestamps in `Asia/Kolkata` (IST), adjust display priority, toggle enabled/disabled status, view `Active` / `Upcoming` / `Expired` / `Disabled` badges, and preview public offer cards.
- **Photo Gallery Management (`Photo Gallery` tab)**:
  - Upload single or multiple images (JPG, JPEG, PNG, WebP, max 5 MB with automatic client-side compression for large images; new uploads default to **Hidden** until published), preview before uploading, track per-file upload progress, and inspect individual upload failures.
  - Drag-and-drop image reordering (plus arrow controls), individual or bulk Publish/Hide visibility controls, image replacement preserving gallery slot order, metadata editing, live public gallery preview, and bulk actions (Select All, Deselect All, Bulk Publish, Bulk Hide, Bulk Reorder, Bulk Delete with confirmation).
- **Administrator Management (`Administrators` tab)**:
  - Lists registered admin accounts (`email`, `created_at`) and highlights the currently signed-in account.
  - **Add New Administrator Modal**: Create additional admin users with email format validation, minimum 6-character password enforcement, and password confirmation.
  - **Remove Administrator**: Delete other admin accounts with confirmation prompt, while preventing self-removal and deletion of the last remaining administrator.

### Backend & Reliability Features

- **Offers & Enquiry Server Functions (`src/lib/offers/offer-server.ts`)**:
  - Public functions (`getActiveOffers`, `getFeaturedOffer`, `submitEnquiry`) and admin-protected functions (`getAllOffers`, `createOffer`, `updateOffer`, `deleteOffer`, `toggleOfferStatus`) powered by TanStack Start `createServerFn` and Zod validation.
  - Server-side offer eligibility checks (`is_enabled`, `now >= start_at`, `now < expires_at`) during both public retrieval and enquiry submission (`offer_id`).
- **Lead Capture API (`POST /api/contact`)**:
  - In-memory per-IP rate limiting (5 requests per 60 seconds, returning `429` with `Retry-After`).
  - JSON parsing, Zod schema validation, whitespace normalization, email lowercasing, and silent honeypot rejection.
  - Server-side persistence to Supabase `public.leads` using the service role key.
  - Non-blocking `triggerFutureIntegrations` extensibility hook for future email, SMS, CRM, or webhook notifications.
- **Admin Auth & Management API (`/api/admin/*`)**:
  - `POST /api/admin/login`: Verifies credentials against `public.admins` using salted PBKDF2-SHA512 hashes, auto-seeds a default super admin from environment variables if the table is empty, and sets an AES-256-CBC encrypted `HttpOnly; Secure; SameSite=Strict` cookie (24-hour TTL).
  - `POST /api/admin/logout`: Clears the `admin_session` cookie.
  - `GET /api/admin/leads`: Fetches all leads ordered by `created_at` descending (requires valid session).
  - `POST /api/admin/leads/status`: Updates a lead's `status` (requires valid session).
  - `DELETE /api/admin/leads`: Deletes a lead by `id` (requires valid session).
  - `GET /api/admin/list-admins`: Lists admin IDs, emails, creation timestamps, and the current session email (requires valid session).
  - `POST /api/admin/create-admin`: Hashes passwords with PBKDF2-SHA512 and inserts a new admin record, handling duplicate emails (requires valid session).
  - `DELETE /api/admin/delete-admin`: Removes an administrator by `id` or `email`, preventing self-deletion and removal of the last remaining admin (requires valid session).
  - `POST /api/admin/gallery/upload` & `POST /api/admin/gallery/replace`: Session-authenticated multipart image upload and replacement endpoints storing files in the `muscle-flex-gallery` Supabase Storage bucket and metadata in `public.gallery_images` with rollback cleanup on failure.
  - Gallery server functions (`src/lib/gallery/gallery-server.ts`): `getPublishedGalleryImages`, `getAllGalleryImages`, `updateGalleryImage`, `toggleGalleryVisibility`, `reorderGalleryImages`, `bulkUpdateGalleryVisibility`, `deleteGalleryImage`, `bulkDeleteGalleryImages`, and `seedDefaultGalleryImages`.
- **Multi-Layer Error Handling**:
  - Client/route error boundary and custom 404 page in `src/routes/__root.tsx` with optional Lovable error reporting (`window.__lovableEvents`).
  - Request middleware error boundary in `src/start.ts` rendering a fallback HTML error page (`src/lib/error-page.ts`).
  - Catastrophic SSR error normalization in `src/server.ts` + `src/lib/error-capture.ts` to replace h3 swallowed 500 JSON responses with a user-friendly HTML page.

## Architecture

### High-level

- **Framework**: TanStack Start (full-stack React SSR + server request middleware).
- **Routing**: File-based routing in `src/routes` (`/` and `/admin`).
- **State & Data**: Local React state for section UI and admin dashboard interactions; TanStack Query client provisioned globally in `src/router.tsx`.
- **Styling**: Tailwind CSS v4 with custom dark/charcoal/metallic-silver theme tokens, `.glass` surfaces, `.text-metal` gradients, and `.reveal` transitions in `src/styles.css`.

### Runtime flow

```mermaid
flowchart TD
  A[Browser Request] --> B[src/server.ts Wrapper]
  B --> C[src/start.ts Middleware]
  C -->|/api/contact| D[Rate Limit, Zod Validation & Supabase Insert]
  C -->|/api/admin/*| E[Session Auth, Lead CRUD & Admin Management]
  C -->|Page Requests| F[TanStack Router via routeTree]
  F --> G[Root Shell src/routes/__root.tsx]
  G --> H[Home Page src/routes/index.tsx]
  G --> I[Admin Portal src/routes/admin.tsx]

  B --> J[SSR Catastrophic Error Normalization]
  C --> K[Request-Level Error Middleware]
  G --> L[Root React Error Boundary + Lovable Reporting]
```

### Folder overview

- `src/routes/__root.tsx`: App shell, global head/fonts/metadata, 404 page, root error boundary, and Sonner `Toaster`.
- `src/routes/index.tsx`: Public landing page (`/`) composing all sections and `HealthClub` JSON-LD metadata.
- `src/routes/admin.tsx`: Admin Portal (`/admin`) with login view, leads dashboard, lead detail modal, and administrator management.
- `src/components/gallery/*`: Dynamic gallery admin and lightbox components (`AdminGalleryManager`, `GalleryUploadModal`, `GalleryLightbox`).
- `src/components/offers/*`: Promotional offer UI components (`AdminOffersManager`, `OfferForm`, `OffersSection`, `OfferCard`, `OfferPopup`, `FloatingOfferCounter`, `CountdownTimer`).
- `src/components/sections/*`: Landing page sections (`Nav`, `Hero`, `Stats`, `About`, `Services`, `Membership`, `Gallery`, `Testimonials`, `FAQ`, `Contact`, `Footer`, `FloatingWhatsApp`).
- `src/components/ui/*`: Reusable Radix/shadcn-style UI primitives plus `SafeImage` (`safe-image.tsx`) and Sonner (`sonner.tsx`).
- `src/hooks/use-reveal.ts`: `IntersectionObserver` scroll-reveal hook.
- `src/hooks/use-mobile.tsx`: Mobile viewport detection hook.
- `src/router.tsx`: Router creation and `QueryClient` context wiring.
- `src/start.ts`: TanStack Start middleware (`adminMiddleware`, `contactMiddleware`, `errorMiddleware`).
- `src/server.ts`: Server entry wrapper and SSR catastrophic error normalization.
- `src/lib/admin-auth.ts`: Server-side PBKDF2 password hashing and AES-256-CBC `admin_session` verification.
- `src/lib/contact-server.ts`: Shared lead capture validation, rate limiting, and server-side offer eligibility verification.
- `src/lib/gallery/*`: Gallery Zod schemas (`gallery-schema.ts`), image validation/compression/layout/bulk-reorder utilities (`gallery-utils.ts`), Supabase/Storage queries (`gallery-queries.server.ts`), and TanStack Start server functions (`gallery-server.ts`).
- `src/lib/offers/*`: Shared offer schemas (`offer-schema.ts`), IST/priority/status helpers (`offer-utils.ts`), Supabase queries (`offer-queries.server.ts`), and TanStack Start server functions (`offer-server.ts`).
- `src/lib/constants.ts`: Brand contact constants, navigation items, and SVG logo fallback.
- `src/lib/env.ts`: Zod-validated server environment configuration.
- `src/lib/lead-schema.ts`: Shared Zod lead validation schema used by client and server.
- `src/lib/supabase-server.ts`: Server-only Supabase client configured with the service role key.
- `src/lib/error-capture.ts`: Out-of-band global error/rejection capture for SSR diagnostics.
- `src/lib/error-page.ts`: Standalone fallback HTML error page renderer.
- `src/lib/lovable-error-reporting.ts`: Optional bridge to `window.__lovableEvents`.
- `src/styles.css`: Tailwind v4 imports, custom CSS variables, gradients, and utility classes.
- `supabase/migrations/20260626_create_leads.sql`: `public.leads` table schema, RLS policies, and indexes.
- `supabase/migrations/20260626_create_admins.sql`: `public.admins` table schema, RLS policies, and email index.
- `supabase/migrations/20261230_create_offers.sql`: `public.offers` table schema, RLS policies, indexes, and `public.leads.offer_id` foreign key migration.
- `supabase/migrations/20261230_create_gallery_images.sql`: `public.gallery_images` table schema, RLS policies, `muscle-flex-gallery` Storage bucket, and storage object policies.
- `scripts/migrate-existing-gallery.mjs`: Idempotent script to upload and register the 7 existing static club photos into Supabase Storage and `public.gallery_images`.

## Tech Stack

- **Frontend**: React 19, TypeScript, TanStack Start, TanStack Router, TanStack Query
- **Styling & UI**: Tailwind CSS v4, `tw-animate-css`, Radix UI / shadcn-style primitives, Lucide icons, Sonner toasts
- **Validation**: Zod (client form + server middleware + environment config)
- **Backend & Database**: TanStack Start server middleware, Node `crypto` (PBKDF2 & AES-256-CBC), Supabase (`@supabase/supabase-js`)
- **Build & Tooling**: Vite 8, `@lovable.dev/vite-tanstack-config`, Nitro (Cloudflare default target in preset), ESLint, Prettier

## Database Schema (Supabase)

SQL migrations are located in `supabase/migrations/`:

1. **`public.leads`** (`supabase/migrations/20260626_create_leads.sql` + `supabase/migrations/20261230_create_offers.sql`):
   - Columns: `id` (uuid PK), `full_name`, `email`, `phone`, `message`, `preferred_plan`, `offer_id` (nullable uuid FK -> `public.offers(id)` `ON DELETE SET NULL`), `source`, `utm_source`, `utm_medium`, `utm_campaign`, `page_url`, `referrer`, `status` (default `'new'`), `created_at`.
   - RLS enabled: `anon`/`public` select, insert, and update are denied; `authenticated` users with JWT `role = 'admin'` have full access. Server routes bypass RLS safely using the server-only `SUPABASE_SERVICE_ROLE_KEY`.
2. **`public.admins`** (`supabase/migrations/20260626_create_admins.sql`):
   - Columns: `id` (uuid PK), `email` (unique), `password_hash`, `created_at`.
   - RLS enabled: `anon`/`public` access is denied; `authenticated` admins are permitted.
3. **`public.offers`** (`supabase/migrations/20261230_create_offers.sql`):
   - Columns: `id` (uuid PK), `title`, `description`, `category` (`'regular'`/`'festival'`), `discount_type` (`'percentage'`/`'fixed'`/`'benefit'`), `discount_value`, `benefit_description`, `start_at`, `expires_at`, `priority`, `is_enabled`, `created_at`, `updated_at`.
   - RLS enabled: public `SELECT` allowed only when `is_enabled = true and now() >= start_at and now() < expires_at`; public mutations denied; authenticated admins permitted.
4. **`public.gallery_images` & `muscle-flex-gallery` bucket** (`supabase/migrations/20261230_create_gallery_images.sql`):
   - Columns: `id` (uuid PK), `title`, `description`, `image_url`, `storage_path`, `is_published` (default `true`), `display_order`, `created_at`, `updated_at`.
   - RLS enabled: public `SELECT` allowed only when `is_published = true`; public mutations denied; authenticated admins permitted.
   - Storage bucket `muscle-flex-gallery` configured as public read (5 MB max, `image/jpeg`, `image/png`, `image/webp`) with admin-only write/delete policies.

## Environment Variables

Configure these in your server environment (validated by `src/lib/env.ts`):

| Variable                    | Required | Default                 | Description                                                                                  |
| --------------------------- | -------- | ----------------------- | -------------------------------------------------------------------------------------------- |
| `SUPABASE_URL`              | Yes      | —                       | Supabase project URL                                                                         |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes      | —                       | Server-only Supabase service role key (also used to derive the admin session encryption key) |
| `ADMIN_EMAIL`               | No       | `admin@muscleflex.club` | Initial super admin email seeded when `public.admins` is empty                               |
| `ADMIN_PASSWORD`            | No       | `flexforge-admin-2026`  | Initial super admin password (min 6 chars; override in production)                           |

## Scripts

- `npm run dev`: Start local development server (`vite dev`).
- `npm run build`: Build client and SSR bundles (`vite build`).
- `npm run build:dev`: Build in development mode (`vite build --mode development`).
- `npm run preview`: Preview production build (`vite preview`).
- `npm run lint`: Run ESLint (`eslint .`).
- `npm run format`: Run Prettier formatting (`prettier --write .`).

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Apply the SQL migrations in `supabase/migrations/` to your Supabase project (`20260626_create_leads.sql` and `20260626_create_admins.sql`).

3. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (and optionally `ADMIN_EMAIL` and `ADMIN_PASSWORD`) in your environment.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Build for production:

   ```bash
   npm run build
   ```

## Dependency & Implementation Notes

- **Map Embed**: `leaflet`, `react-leaflet`, and `@types/leaflet` are installed in `package.json`, while the Contact section currently uses a Google Maps `iframe` embed.
- **WhatsApp Integration**: Configured as a click-to-chat deep link (`https://wa.me/918452889762`, `+91 84528 89762`) in the Contact section, Footer, and floating FAB (not the WhatsApp Business API).
- **Rate Limiting**: `POST /api/contact` uses an in-memory `Map` per server instance (5 requests/minute/IP).
- **Placeholder Links**: The Facebook icon link in `Footer.tsx` currently points to `#` (Instagram links to `https://www.instagram.com/muscleflexfc/`).
- **Admin Cookie Flag**: `/api/admin/login` sets the `Secure` attribute on `admin_session`, so production deployments should run over HTTPS.
- **Lovable Platform**: Build configuration uses `@lovable.dev/vite-tanstack-config`; see `AGENTS.md` for git history guidelines when syncing with Lovable.
