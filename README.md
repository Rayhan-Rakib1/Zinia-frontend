# Zinnia E-Commerce Platform

[![Live](https://img.shields.io/badge/Live-zinniabd.com-111827)](https://zinniabd.com)
[![Next.js](https://img.shields.io/badge/Next.js-16.2.3-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-149ECA?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss)](https://tailwindcss.com/)

A modern fashion e-commerce storefront for Zinnia Bangladesh. The application provides product discovery, category browsing, shopping cart and wishlist experiences, guest and account checkout, order tracking, customer profiles, and SEO-focused public content.

**Live website:** [https://zinniabd.com](https://zinniabd.com)

---

## Screenshots

### Category Experience

| Desktop | Mobile |
| --- | --- |
| ![Zinnia category desktop](./category-desktop.png) | ![Zinnia category mobile](./category-mobile.png) |

---

## Key Features

- Modern, responsive fashion storefront
- Featured categories and promotional banners
- Top-selling and new-arrival product sections
- Product search and category-based filtering
- Product image galleries and detailed product pages
- Persistent shopping cart
- Wishlist management
- Registered-user and guest order support
- Checkout preview and order placement
- Order history and order detail pages
- Guest order tracking
- Address management
- Sign-in, sign-up, and social authentication callbacks
- Size guide, shipping, returns, refund, payment, and policy pages
- Google Analytics and Meta Pixel integration
- Structured SEO metadata, sitemap, robots, and JSON-LD

---

## Technology Stack

| Technology | Purpose |
| --- | --- |
| Next.js 16 | App Router, server components, server actions, and metadata |
| React 19 | Interactive UI and client components |
| TypeScript | Type-safe application code |
| Tailwind CSS 4 | Responsive utility-first styling |
| shadcn/ui and Base UI | Accessible reusable interface components |
| TanStack React Query | Client-side data fetching and caching |
| Axios | API communication |
| next-themes | Theme support |
| Sonner | Toast notifications |
| Hugeicons and Lucide React | Interface icons |

---

## Project Structure

```text
Zinia/
├── public/
│   ├── images/
│   ├── manifest.webmanifest
│   └── placeholder-product.svg
├── src/
│   ├── actions/
│   │   ├── auth/
│   │   ├── banners/
│   │   ├── cart/
│   │   ├── categories/
│   │   ├── order/
│   │   ├── products/
│   │   └── wishlist/
│   ├── app/
│   │   ├── (auth)/
│   │   ├── (public)/
│   │   ├── (shop)/
│   │   ├── (user)/
│   │   ├── api/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── analytics/
│   │   ├── cart/
│   │   ├── category/
│   │   ├── checkout/
│   │   ├── home/
│   │   ├── order/
│   │   ├── product/
│   │   ├── profile/
│   │   ├── shared/
│   │   ├── ui/
│   │   └── wishlist/
│   ├── contexts/
│   ├── data/
│   ├── lib/
│   └── types/
├── category-desktop.png
├── category-mobile.png
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm, pnpm, yarn, or bun
- Access to the Zinnia API

### Installation

```bash
git clone https://github.com/Rayhan-Rakib1/Zinia-frontend.git
cd Zinia-frontend
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
API_URL=http://localhost:5000/api/v1
# or use API_PROXY_TARGET_URL / NEXT_PUBLIC_API_URL

NEXT_PUBLIC_SERVER_URL2=http://localhost:5000
NEXT_PUBLIC_R2_PUBLIC_URL=https://your-r2-public-domain.example

NEXT_PUBLIC_META_PIXEL_ID=your-meta-pixel-id
NEXT_PUBLIC_FACEBOOK_PIXEL_ID=your-facebook-pixel-id
NEXT_PUBLIC_WHATSAPP_NUMBER=8801705669795

NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your-google-verification-code
NEXT_PUBLIC_BING_SITE_VERIFICATION=your-bing-verification-code
NEXT_PUBLIC_PINTEREST_VERIFICATION=your-pinterest-verification-code
```

| Variable | Description |
| --- | --- |
| `API_URL` | Preferred server-side API base URL |
| `API_PROXY_TARGET_URL` | Alternative API proxy target |
| `NEXT_PUBLIC_API_URL` | Public API fallback |
| `NEXT_PUBLIC_SERVER_URL2` | Base URL used for legacy `/uploads` image paths |
| `NEXT_PUBLIC_R2_PUBLIC_URL` | Public Cloudflare R2 media base URL |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel identifier |
| `NEXT_PUBLIC_FACEBOOK_PIXEL_ID` | Optional Facebook Pixel identifier |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp support number |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Bing Webmaster verification |
| `NEXT_PUBLIC_PINTEREST_VERIFICATION` | Pinterest domain verification |

The API client defaults to `http://localhost:5000/api/v1` when no API variable is configured.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

---

## Main Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage |
| `/shop` | Shop and product listings |
| `/shop/[category]` | Category and search-style product pages |
| `/auth/sign-in` | Customer sign-in |
| `/auth/sign-up` | Customer registration |
| `/checkout` | Checkout |
| `/checkout/success` | Successful order confirmation |
| `/account` | Customer account |
| `/profile/orders` | Customer order history |
| `/profile/address` | Saved delivery addresses |
| `/track-order` | Guest order tracking |
| `/about`, `/contact`, `/blog` | Public company and content pages |
| `/shipping`, `/returns`, `/refund`, `/payment-methods` | Store policies |

---

## Deployment

The project can be deployed on Vercel or any Node.js hosting platform that supports Next.js 16.

Before deploying:

1. Configure the environment variables for the production API and media domains.
2. Set the Meta Pixel and search-verification values if required.
3. Run `npm run build`.
4. Deploy the repository and set the production domain to `zinniabd.com`.

```bash
npm run build
npm run start
```

---

## Contact

- Website: [zinniabd.com](https://zinniabd.com)
- Email: [zinniabangladesh@gmail.com](mailto:zinniabangladesh@gmail.com)
- Phone: [+8801705669795](tel:+8801705669795)
- Facebook: [Zinnia Bangladesh](https://facebook.com/zinniabd.official)
- Instagram: [@zinniabd.official](https://www.instagram.com/zinniabd.official/)
- Address: Cumilla, Bangladesh

---

## Author

**Rayhan Rakib**

- GitHub: [@Rayhan-Rakib1](https://github.com/Rayhan-Rakib1)
- Repository: [Zinia-frontend](https://github.com/Rayhan-Rakib1/Zinia-frontend)
