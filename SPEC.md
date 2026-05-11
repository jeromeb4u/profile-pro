# ProfilePro — Spec

## 1. Concept & Vision

ProfilePro is a living link-in-bio for creators — one URL that always shows what you're actually working on right now. Unlike Linktree's static approach, ProfilePro auto-displays your latest YouTube video, trending tweet, and newest Instagram post in real time. Connect once, stays fresh forever.

## 2. Design Language

**Aesthetic:** Dark, minimal, content-first — creator energy with rose accent punch.

**Colors:**
- Background: #09090b
- Surface: #18181b
- Border: #27272a
- Primary: #e11d48 (rose)
- Secondary: #f97316 (orange)
- Success: #22c55e
- Text: #fafafa
- Muted: #71717a

**Typography:** Inter (Google Fonts)

**Spatial system:** Generous padding, 8px base unit, max-w-6xl containers.

**Motion:** Subtle fade-ups on scroll, hover scale on cards, smooth nav transitions.

**Icons:** Lucide React

## 3. Layout & Structure

- **NavBar:** Logo | Features | Templates | Pricing | Login | Create Free
- **Hero:** Full-width headline + subtext + CTA button
- **Profile Preview:** Mock profile page with auto-updating content cards (YouTube/Twitter/Instagram)
- **Features grid:** 6 cards in 2-row, 3-col grid
- **How It Works:** 4 steps with numbered badges
- **Stats bar:** 3 key metrics
- **Testimonials:** 3 creator cards
- **Pricing:** 3 tiers (Free / Starter $5 / Pro $12)
- **CTA:** Centered call to action
- **Footer:** Links + copyright

## 4. Features & Interactions

- Responsive design (mobile-first)
- Hover states on all interactive elements
- Smooth scroll between sections
- Navbar CTA button with rose gradient
- Pricing cards with highlighted "Pro" tier
- Testimonial cards with engagement stats

## 5. Component Inventory

- **NavBar:** Logo text, nav links, CTA button
- **HeroSection:** Large headline, subtext, primary CTA
- **ProfilePreview:** Avatar + name + bio + 3 content cards (YouTube, Twitter, Instagram)
- **FeaturesGrid:** 6 feature cards with icon, title, description
- **HowItWorks:** 4-step horizontal flow with numbered badges
- **StatsBar:** 3 stat items with large numbers and labels
- **Testimonials:** 3 cards with avatar, name, quote, follower/engagement stats
- **PricingSection:** 3 tier cards (Free/Starter/Pro)
- **CTASection:** Centered heading + button
- **Footer:** Links + copyright

## 6. Technical Approach

- **Framework:** Next.js 15 App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with `@import "tailwindcss";` and `@theme {}`
- **Icons:** Lucide React
- **Deploy:** Vercel CLI with token auth
- **No backend** — pure static marketing landing page

## 7. File Structure

```
profile-pro/
├── SPEC.md
├── package.json
├── next.config.js
├── tsconfig.json
├── postcss.config.js
├── .gitignore
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
```