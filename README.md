# Nasrullah Enterprises — B2B Wholesale Digital Showroom

A premium, production-ready **B2B e-commerce / digital showroom** website for Nasrullah Enterprises — an immersive virtual warehouse experience built on **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**.

> The visual identity is derived from the company's **actual logo** (navy `#0A1930` + chrome metallic + green accents) and the **physical store/showroom** (electric-blue racking, deep indigo ambience, glowing green HUD accents). The homepage renders a live **pseudo-3D warehouse aisle** (perspective shelving, floating crate particles, parallax + scroll depth) with graceful fallbacks.

---

## ✨ Features

- **Immersive 3D digital showroom** — CSS/JS 3D warehouse scene (perspective shelves, floating crates, depth fog, scroll + mouse parallax), reduced-motion & mobile fallbacks
- **Animated brand logo** — the real logo with entrance animation, hover parallax/glow, navbar integration
- **Full B2B catalogue** — 20 products across 5 categories (industrial, electronics, plumbing, tools, safety), with subcategories, specs, features, MOQ, availability
- **Complete routes** — Home, Products (search/filter/sort), Category, Product detail, Categories, About, Founders, Partnerships, Contact, Privacy, Terms
- **WhatsApp-first commerce** — floating button (+92 302 1433539), pre-filled messages, "Order on WhatsApp" CTAs on every product, contact page
- **SEO** — metadata, Open Graph, Twitter, JSON-LD, `sitemap.xml`, `robots.txt`, canonical URLs, semantic HTML
- **Security** — security headers (CSP, nosniff, referrer), restricted image remotePatterns, validated contact form, no secrets in code
- **Performance** — static generation, dynamic imports, lazy image loading, GPU-friendly transforms, reduced-motion support

---

## 🧰 Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16.3.1 (App Router, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4, design tokens |
| Animation | Framer Motion, custom canvas 3D |
| Icons | Lucide React |
| Quality | ESLint 9 (flat config) + TypeScript |

---

## 🚀 Getting Started

### Prerequisites
- Node.js **20.9+** (LTS recommended)
- npm **10+**

### Install & Run

```bash
npm install
npm run dev          # http://localhost:3000
```

### Production

```bash
npm run build
npm start            # http://localhost:3000
```

---

## 🔐 Environment Variables

Copy `.env.example` → `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | No | Canonical site URL (defaults to localhost in dev) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | No | WhatsApp number (defaults to `923021433539`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional | Supabase project URL (for future DB integration) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional | Supabase anon key (never the service-role key!) |

> The site runs **without** any env vars — it degrades gracefully with hard-coded sensible defaults. Supabase integration is architected but not required for the static catalogue.

---

## 🗄️ Database (Supabase — optional future integration)

The application currently ships with a **centralized, typed data layer** (`src/data/products.ts`, `src/data/site.ts`) — zero database required. To move to Supabase:

1. Create a Supabase project.
2. Add `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`.
3. Create tables `categories` and `products` with: `id, slug, name, description, image, price, min_order, availability, featured, timestamps`.
4. Enable **Row Level Security** (public read for both tables).
5. Swap the functions in `src/data/products.ts` for Supabase queries — the components already consume the same interface.

---

## 📁 Project Structure

```
src/
├── app/                     # App Router pages
│   ├── page.tsx             # Home (hero, categories, products, why-us, CTA)
│   ├── layout.tsx           # Root layout (fonts, metadata, nav, footer)
│   ├── products/            # Catalogue, category, product detail
│   ├── categories/          # Category overview
│   ├── contact/  about/  founders/  partnerships/  privacy/  terms/
│   ├── sitemap.ts  robots.ts  not-found.tsx  error.tsx  loading.tsx
├── components/              # Navbar, Footer, Logo, WhatsAppFloat, Background3D, ui/
├── data/                    # products.ts, site.ts, icons.ts
├── styles/  (globals.css)
public/
├── images/                  # logo.png, store.jpg, products/*.jpg
```

---

## ☁️ Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework preset: **Next.js** (auto-detected).
4. Add env vars from `.env.example` if needed.
5. Deploy — the build passes with **zero errors** (verified).

### From CLI

```bash
npm i -g vercel
vercel           # preview
vercel --prod    # production
```

---

## 🔒 Security Notes

- **No secrets** in the repo — only `.env.example` with placeholders.
- Image `remotePatterns` allow only `images.unsplash.com` + `*.supabase.co`; all product imagery is self-hosted under `/public`.
- Security headers: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, strict `Content-Security-Policy`.
- All user-facing forms are client-validated; no server-side data mutation in this version.

---

## ✅ Quality Gate

- `npm run lint` → **passes** (flat ESLint config, 0 errors)
- `npm run build` → **passes** (14 routes, 0 TypeScript errors)
- All routes verified **200** in production (`next start`) incl. dynamic category/product pages
- Zero console errors on desktop + mobile (headless Chromium)

---

## 🧭 Troubleshooting

| Issue | Fix |
|---|---|
| `npm run build` fails | Delete `node_modules` + `package-lock.json`, `npm install` again |
| Images missing | Ensure `public/images/` exists (logo.png, store.jpg, products/*.jpg) |
| 404 on dynamic routes | Routes live under `src/app/` — never `src/data/` |
| Font not loading | Google Fonts blocked? Remove `@import` in `globals.css` |

---

© 2026 Nasrullah Enterprises. All rights reserved.
