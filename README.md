# Credix — Modern Digital Banking (Demo)

A modern, multi-page fintech and digital banking marketing & interactive demo site built with React, TypeScript, Vite, Tailwind CSS, GSAP, and Lenis.

> **Note:** This is a frontend demonstration project. All accounts, balances, metrics, and form submissions are illustrative mock data.

## Features

- **Multi-page SPA Navigation**: Client-side History API routing across Home (`/`), Product (`/product`), Pricing (`/pricing`), Company (`/company`), Journal (`/journal` & `/journal/:slug`), Contact (`/contact`), and Legal (`/legal`).
- **Interactive Account Onboarding Modal**: Simulated account creation flow supporting `Personal`, `Business`, and `Investor` tiers with instant virtual card preview.
- **Smooth Scrolling & Motion**: Powered by `gsap` (ScrollTrigger) and `lenis` with `prefers-reduced-motion` support.
- **Responsive Dark UI**: Designed for desktop and mobile with device mockups (phone and Apple Watch showcases).

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4
- **Animations**: GSAP + Lenis + Motion
- **Icons**: Lucide React

## Local Development

**Prerequisites:** Node.js (v20+ recommended)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Run typechecking and production build:
   ```bash
   npm run lint
   npm run build
   ```

## Deploying to Vercel

This project includes a [vercel.json](./vercel.json) SPA rewrite configuration so all client-side routes resolve cleanly on refresh.

1. Push the repository to GitHub/GitLab/Bitbucket, or deploy directly using the Vercel CLI:
   ```bash
   npx vercel
   ```
2. Vercel auto-detects **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

## Author & Copyright

**Viraj Mane**

© 2026 Viraj Mane. All rights reserved.
