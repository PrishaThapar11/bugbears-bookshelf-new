# Bugbear's Bookshelf
![CI](https://github.com/PrishaThapar11/bugbears-bookshelf-new/actions/workflows/ci.yml/badge.svg)

A personal book-review and essay blog with a dark-academia "library" design, built from scratch with Next.js and Supabase.

**Live site:** https://bugbears-bookshelf-new.vercel.app

<img width="1917" height="968" alt="Screenshot 2026-12-23 182753" src="https://github.com/user-attachments/assets/a76c0ed6-832f-42fc-8614-161a5914ca72" />

## Features

**Readers**
- Bookshelf home page, blog list with tag filtering, and full-text search
- Markdown posts with reading time, tags and per-post share previews (Open Graph images)
- Comments, held for approval before they appear
- RSS feed, sitemap, robots.txt and structured data for search engines
- Optional page-turn and candle sounds (off by default)

**Author (admin at `/admin`)**
- Create, edit, publish and delete posts, with cover image upload and spine colour picker
- Moderate comments (approve, hide, delete)
- Manage the "currently reading" shelf shown on the About page
- Email alert when a new comment arrives

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router, Server Components, Server Actions) |
| Database, auth, file storage | Supabase (Postgres + Row Level Security) |
| Hosting | Vercel |
| Email alerts | Resend |
| Analytics | Vercel Web Analytics |

## How it fits together

```mermaid
flowchart LR
  Visitor --> Vercel["Next.js on Vercel"]
  Vercel -->|"read published posts, approved comments"| DB[("Supabase Postgres")]
  Visitor -->|"submit comment (held for approval)"| Vercel
  Admin --> Vercel
  Vercel -->|"writes, only as the admin user"| DB
  Vercel --> Storage[("Supabase Storage: covers")]
  Vercel -->|"new comment alert"| Resend
```

## Security model

- The Supabase anon key is public by design. **Row Level Security is what protects the data**: the public can only read published posts, approved comments and the reading list, and can only insert unapproved comments. Only the admin account can write anything else, including cover uploads.
- Every admin page and server action calls `requireAdmin()`, which checks the signed-in user against `ADMIN_EMAIL`.
- New sign-ups are disabled in Supabase Auth.
- Comments are length-limited in the database and links are rejected.
- Markdown is rendered without raw HTML, and the share-preview JSON-LD is escaped.

## Decisions I made

- **Server Actions for the admin:** no separate API to build and maintain.
- **Row Level Security as the real lock:** the Supabase key in the browser is public by design, so database policies decide who can read and write. The server checks the admin again on top.
- **Comments held for approval:** visitors can only insert comments marked unapproved, even if they call the API directly.
- **Posts live in Postgres, not in git:** easy to write from the admin page, but it means I need backups.
- **Markdown rendered without raw HTML:** so a post can't inject scripts.
- 
## Run it locally

```bash
git clone https://github.com/PrishaThapar11/bugbears-bookshelf-new.git
cd bugbears-bookshelf-new
npm install
cp .env.example .env.local   # then fill in your own values
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Name | Needed | What it is |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | yes | Supabase anon (public) key |
| `ADMIN_EMAIL` | yes | The only email allowed into `/admin` (server-side only) |
| `RESEND_API_KEY` | no | Enables comment alert emails |
| `ALERT_EMAIL` | no | Where the alerts are sent |

### Database

Tables: `posts`, `comments`, `reading_list`, and a public storage bucket `covers`. The full schema, including the Row Level Security policies, is in [`supabase/schema.sql`](supabase/schema.sql). Replace `you@example.com` in it with your admin email before running it in the Supabase SQL Editor.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run lint` | Lint the code |
| `node scripts/make-og-images.mjs` | Make 1200x630 share images from `public/images` |

## Quality checks

GitHub Actions runs lint and a production build on every push and pull request, and Dependabot opens weekly dependency updates.

## Roadmap

- [ ] Upgrade to the latest Next.js major version
- [ ] Unit tests for the pure helpers (`slugify`, `parseTags`, search sanitiser)
- [ ] Custom domain and sending email from it
- [ ] Newsletter sign-up

## License
The code is MIT licensed. The writing and images on the site are © Prisha Thapar and aren't covered by that license.
