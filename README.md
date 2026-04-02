# Mark Calixto — AI Portfolio

An interactive AI-powered portfolio built with Next.js, Vercel AI SDK, and Framer Motion. Features a conversational AI avatar that answers questions about Mark's work, skills, and projects in real time.

## Features

- Animated SVG avatar with breathing, blinking, thinking, and speaking states
- Streaming AI chat powered by Groq (Llama-3.1-70B) or OpenAI GPT-4o-mini
- Inline project cards triggered by conversation context
- Rainbow liquid gradient that follows the mouse cursor
- Liquid splash ripple effect on click
- Light / dark mode toggle
- Suggestion chips for quick conversation starters
- Fully responsive — mobile and desktop

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your API key:

```
# Recommended — free tier available at console.groq.com
GROQ_API_KEY=your_groq_api_key_here

# OR fallback to OpenAI
# OPENAI_API_KEY=your_openai_api_key_here
```

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Add Project Screenshots

Replace the placeholder images in [components/ProjectCards.tsx](components/ProjectCards.tsx):

```tsx
// Current (placeholder):
imageUrl: 'https://picsum.photos/seed/crm-pipeline-automation/800/450',

// Replace with:
imageUrl: '/screenshots/project-1.png',
```

Place your screenshot files in `/public/screenshots/`.

## Deploy to Vercel

1. Push this repo to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Add your environment variable (`GROQ_API_KEY` or `OPENAI_API_KEY`) in the Vercel dashboard
4. Deploy — done

## Deploy to Render

1. Create a new **Web Service** on [render.com](https://render.com)
2. Connect your GitHub repo
3. Set build command: `npm install && npm run build`
4. Set start command: `npm start`
5. Add environment variable in Render dashboard
6. Deploy

## Tech Stack

- [Next.js 14](https://nextjs.org) — App Router, Edge Runtime
- [Vercel AI SDK](https://sdk.vercel.ai) — streaming chat
- [Groq](https://groq.com) — Llama-3.1-70B inference (free & fast)
- [Framer Motion](https://www.framer.com/motion/) — all animations
- [Tailwind CSS](https://tailwindcss.com) — utility styling
- [Phosphor Icons](https://phosphoricons.com) — iconography
- [react-markdown](https://github.com/remarkjs/react-markdown) — markdown rendering in chat
