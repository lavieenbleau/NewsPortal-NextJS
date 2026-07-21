# NewsPortal

A modern, production-ready News Portal web application built with Next.js 15, TypeScript, Tailwind CSS, and Shadcn UI.

## Features

- **Next.js 15 App Router**: Leveraging the latest Next.js features including Server/Client components, and dynamic routing.
- **Modern UI**: Clean, premium SaaS-style interface using Tailwind CSS and Shadcn UI.
- **Dark Mode**: Built-in support for Light, Dark, and System themes.
- **News Integration**: Real-time news fetching using GNews API (with graceful fallback to mock data).
- **Search & Categories**: Robust search functionality and categorized news feeds.
- **Local Bookmarks**: Save your favorite articles locally.
- **State Management**: Optimized data fetching and caching using TanStack React Query.
- **SEO Optimized**: Dynamic metadata and Open Graph tags.
- **Responsive**: Fully responsive design for mobile, tablet, and desktop.

## Prerequisites

- Node.js 18.x or later
- npm or yarn

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```
   Add your [GNews API Key](https://gnews.io/) to `.env.local`. If you don't provide an API key, the app will automatically fall back to using mock data.

3. **Run the Development Server**
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Architecture

- `src/app`: Next.js App Router pages and layouts.
- `src/components`: Reusable UI components (Shadcn UI base components and custom components).
- `src/hooks`: Custom React hooks (React Query fetching, local storage management).
- `src/services`: API service layers (Axios configuration).
- `src/types`: TypeScript interfaces and type definitions.

## Tech Stack
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS v4
- Shadcn UI
- TanStack Query
- Axios
- Lucide React
- date-fns
