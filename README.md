# Prince Hardware & Sanitary Store — Website

A modern, responsive website for **Prince Hardware & Sanitary Store** built with Next.js, TypeScript, and Tailwind CSS.

## 🛠️ Tech Stack

- **Next.js 16** (App Router) — React framework
- **TypeScript** — Type-safe development
- **Tailwind CSS** — Utility-first styling
- **Lucide React** — Beautiful icons
- **Static Export** — Pre-rendered HTML for fast, serverless hosting

## 🚀 Getting Started

### Prerequisites
- Node.js 20.9+ installed
- npm or yarn

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

This generates a static site in the `out/` directory.

## Deploy to existing Cloudflare Worker

The site is a static export, hosted as Worker static assets. The existing `wrangler.jsonc` targets `princehardwareandsanitarystore` and serves `out/`.

```bash
npm ci
npm run lint
npm run build
npx wrangler login
# Preview locally before deployment
npx wrangler dev
# Only after review and successful validation:
npx wrangler deploy
```

Live URL: https://princehardwareandsanitarystore.yogeshwarpatel24.workers.dev/

The public catalogue lives in `src/lib/catalogue.ts`. It is an enquiry list, not a live inventory; confirm stock, sizes and prices with the store. Never commit purchase prices, customer balances, supplier invoices or credentials to this public repository. The quotation basket is held in browser memory and opens WhatsApp for manual sending.

A future private inventory portal needs server-side authentication and authorization, a separate API and database, backups, and stock reconciliation before launch.

## ✏️ Customizing Shop Details

All shop information is in **one file**: `src/lib/constants.ts`

Edit this file to update:
- Shop name, tagline, description
- Phone number(s), email, WhatsApp
- Address
- Google Maps embed URL
- Business hours
- Social media links
- Product categories
- Brands
- Testimonials

After editing, rebuild and redeploy.

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (fonts, SEO metadata)
│   ├── page.tsx            # Home page (assembles all sections)
│   └── globals.css         # Global styles
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Navigation bar
│   │   └── Footer.tsx      # Footer
│   ├── sections/
│   │   ├── Hero.tsx        # Hero banner
│   │   ├── Categories.tsx  # Product categories
│   │   ├── WhyChooseUs.tsx # USP features
│   │   ├── Brands.tsx      # Brand showcase
│   │   ├── Testimonials.tsx# Customer reviews
│   │   └── Contact.tsx     # Contact & map
│   └── ui/
│       └── WhatsAppButton.tsx # Floating WhatsApp CTA
└── lib/
    └── constants.ts        # ⭐ All shop details (edit this!)
```

## 📄 License

Private — built for Prince Hardware & Sanitary Store.

The public catalogue now loads published items from the Business Desk database via a restricted Worker service endpoint; run the staff portal and the public Worker together for local end-to-end development. The static catalogue in `src/lib/catalogue.ts` is the original migration seed and search helper, not the production source of truth. No purchase/selling prices or stock quantities belong in the public API.
