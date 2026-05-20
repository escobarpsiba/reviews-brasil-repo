# Reviews Blog — Documentation

## Overview

An independent editorial review publication CMS built with TanStack Start + Supabase. Reviews Blog
tests supplements, health gear, technology and lifestyle products, publishing honest, unbiased
reviews. Features a public-facing site with reviews, categories, author profiles, legal pages,
and a full admin panel.

---

## Tech Stack

| Category | Technology |
|---|---|
| **Framework** | React 19, TanStack Router 1.x, TanStack Start 1.x |
| **Build** | Vite 7, Cloudflare Workers |
| **Styling** | Tailwind CSS v4, Lucide icons |
| **Database / Auth** | Supabase (PostgreSQL + Auth + Storage) |
| **UI Components** | Radix UI primitives, shadcn/ui, sonner (toasts), recharts (charts) |
| **Forms** | react-hook-form, zod |
| **State / Data** | TanStack Query, TanStack Router loaders |

---

## Project Structure

```
src/
├── server.ts                 # Cloudflare Workers SSR entry
├── router.tsx                # Router creation
├── routeTree.gen.ts          # Auto-generated route tree
├── styles.css                # Tailwind v4 + CSS variables
│
├── lib/
│   ├── db.ts                 # All server functions (CRUD, auth, metrics)
│   ├── supabase.ts           # Supabase client factories
│   ├── auth.tsx              # Auth context, provider, route guard
│   └── utils.ts              # cn() utility
│
├── routes/
│   ├── __root.tsx            # Root layout (Header, Footer, Auth, Toaster)
│   ├── index.tsx             # Homepage
│   ├── about.tsx, contact.tsx, privacy-policy.tsx, etc.
│   ├── reviews.tsx           # Published reviews index
│   ├── reviews.$slug.tsx     # Single review page
│   ├── category.$slug.tsx    # Category page
│   └── admin/
│       ├── login.tsx         # Admin login
│       ├── index.tsx         # Dashboard
│       ├── categories.tsx    # Category manager
│       ├── authors.tsx       # Author manager
│       ├── media.tsx         # Media library
│       ├── seo.tsx           # SEO settings
│       ├── settings.tsx      # Site settings
│       └── reviews/          # Review CRUD
│
└── components/
    ├── admin/                # Admin UI (AdminLayout, ReviewForm, ui primitives)
    └── site/                 # Public site components (Header, Footer, ReviewCard, etc.)
```

---

## Routes

### Public

| Path | Description |
|---|---|
| `/` | Homepage — hero, latest reviews, categories, trust section |
| `/reviews` | All published reviews |
| `/reviews/$slug` | Single review detail |
| `/category/$slug` | Category listing |
| `/about` | About page |
| `/contact` | Contact form |
| `/editorial-policy` | Editorial standards |
| `/affiliate-disclosure` | Affiliate disclosure |
| `/medical-disclaimer` | Medical disclaimer |
| `/privacy-policy` | Privacy policy |
| `/terms-of-use` | Terms of use |
| `/sitemap.xml` | Dynamic XML sitemap |

### Admin (all guarded by `requireAdminAuth` except `/admin/login`)

| Path | Description |
|---|---|
| `/admin/login` | Login form |
| `/admin` | Dashboard with metrics |
| `/admin/reviews` | Reviews list (filterable table) |
| `/admin/reviews/new` | Create review |
| `/admin/reviews/$id` | Edit review |
| `/admin/reviews/$id/preview` | Preview review |
| `/admin/categories` | Category CRUD |
| `/admin/authors` | Author CRUD |
| `/admin/media` | Media library (upload + manage) |
| `/admin/seo` | SEO settings |
| `/admin/settings` | Site settings |

---

## Server Functions (`src/lib/db.ts`)

All server functions use `createServerFn` from TanStack Start and run server-side in Cloudflare
Workers. Write operations use the service client (`getServiceClient()`) which bypasses RLS.
Read operations use the anon client (`getSupabaseClient()`) for public data.

### Categories
- `getCategories()` — GET, all categories ordered by name
- `getCategoryBySlug(slug)` — GET, single category by slug
- `createCategory({ name, slug, description?, image_url? })` — POST
- `updateCategory({ id, values })` — POST
- `deleteCategory(id)` — POST

### Reviews
- `getPublishedReviews()` — GET, published reviews with category/author joins
- `getReviewBySlug(slug)` — GET, single published review
- `getAllReviews()` — GET, all reviews (admin)
- `getReviewById(id)` — GET, single review (admin)
- `createReview(data)` — POST
- `updateReview({ id, values })` — POST
- `deleteReview(id)` — POST
- `getFormOptions()` — GET, categories + authors for dropdowns
- `saveFullReview(payload)` — POST, atomically saves review + pros + cons + FAQs

### Media
- `getMedia()` — GET, all media ordered by created_at desc
- `uploadMedia(formData)` — POST, uploads to Supabase Storage `media` bucket + inserts record

### Settings
- `getSettings()` — GET, all settings as key-value map
- `updateSetting({ key, value })` — POST, upserts a setting

### Dashboard
- `getDashboardMetrics()` — GET, total/published/draft reviews, categories, views, clicks

### Auth
- `signIn({ email, password })` — POST
- `signOut()` — POST
- `getSession()` — GET, current Supabase session
- `getProfile()` — GET, authenticated user's profile

---

## Database Schema (Supabase PostgreSQL)

### `profiles`
Linked to `auth.users` via trigger. Columns: `id`, `name`, `role` (admin|editor|author),
`avatar_url`, `bio`, `created_at`, `updated_at`.

### `categories`
Columns: `id`, `name`, `slug` (unique), `description`, `image_url`, `created_at`, `updated_at`.

### `authors`
Columns: `id`, `name`, `photo_url`, `expertise`, `bio`, `twitter_handle`, `linkedin_handle`,
`created_at`, `updated_at`.

### `reviews`
Columns: `id`, `title`, `slug` (unique), `excerpt`, `content` (HTML), `category_id` (FK),
`author_id` (FK), `featured_image_url`, `product_name`, `affiliate_link`, `cta_button_text`,
`price`, `discount`, `rating` (0-5), `status` (draft|published|scheduled|archived),
`published_at`, `scheduled_at`, `views`, `affiliate_clicks`, `meta_title`, `meta_description`,
`canonical_url`, `focus_keyword`, `created_at`, `updated_at`.

### `review_pros` / `review_cons` / `review_faqs`
Each has `id`, `review_id` (FK, cascade delete), `text` (question/answer for FAQs),
`sort_order`.

### `media`
Columns: `id`, `name`, `url`, `size_bytes`, `mime_type`, `width`, `height`, `alt_text`,
`uploaded_by` (FK), `created_at`.

### `newsletter_subscribers`
Columns: `id`, `email` (unique), `subscribed_at`, `unsubscribed_at`.

### `settings`
Columns: `key` (PK), `value` (JSONB), `updated_at`.

---

## Authentication Flow

1. **Supabase Auth** handles user management natively.
2. **Login** at `/admin/login` calls `signIn()` → `supabase.auth.signInWithPassword()`.
3. The auth response sets session cookies; a DB trigger creates a `profiles` row on signup.
4. **`AuthProvider`** wraps the app in `__root.tsx`, fetches session + profile on mount.
5. **Route protection** uses `requireAdminAuth()` in `beforeLoad` — calls `getSession()`,
   redirects to `/admin/login` if no session found.
6. **Service client** (`getServiceClient()`) uses the service role key for all admin mutations,
   bypassing RLS.

---

## Deployment

### Cloudflare Workers

Config in `wrangler.jsonc`:
- Worker name: `editorial-hub`
- Entry: `src/server.ts`
- `nodejs_compat` flag enabled

### Commands

```bash
npm run dev          # Local development with hot-reload
npm run build        # Production build
npx wrangler deploy  # Deploy to Cloudflare Workers
```

### Environment Variables

Required in `.env` (local) and `.dev.vars` (Cloudflare dev):
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

---

## Supabase Configuration

- **Project URL**: `https://arukimjyfhvwsilaabkc.supabase.co`
- **Auth**: Email/password with built-in `auth.users` table
- **Storage**: `media` bucket (public) for image uploads
- **RLS**: Public can read published reviews/categories/authors; admins/editors have full access
  via `public.get_user_role()` security definer function

Two client factories in `src/lib/supabase.ts`:
- `getSupabaseClient()` — anon client (public reads, RLS enforced)
- `getServiceClient()` — service role client (admin writes, RLS bypassed)

---

## Admin Features

| Feature | Description |
|---|---|
| **Dashboard** | Metrics, recent reviews, performance chart, quick actions |
| **Reviews Manager** | Searchable, filterable table; create/edit with 6-tab form |
| **Review Form** | Tabs: Basic Info, SEO, Product, Summary, Content (HTML), FAQ |
| **Categories** | Grid with CRUD via slide-in drawer |
| **Authors** | Grid with photo, bio, social links; CRUD via slide-in drawer |
| **Media Library** | Upload images (PNG/JPG/WEBP, max 5MB), search grid, detail panel |
| **SEO Settings** | Default meta tags, organization schema |
| **Site Settings** | Site name, logo, social links, disclosures, footer |

---

## Key Conventions

- **Write operations** always use `getServiceClient()` (service role key)
- **Auth checks** in route `beforeLoad` via `requireAdminAuth()`
- **File uploads** use FormData + server function with inputValidator
- **Settings** are stored as key-value pairs with JSONB values
- **Reviews** use an atomic `saveFullReview` that handles pros/cons/FAQs via delete + re-insert
- **Server functions** use `createServerFn` with `.inputValidator()` for typed inputs
- **Toast notifications** use `sonner` (`toast.success` / `toast.error`)
- **Data refresh** after mutations uses `router.invalidate()`
