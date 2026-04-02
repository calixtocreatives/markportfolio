import type { Metadata, Viewport } from 'next'
import './globals.css'

// Exporting viewport separately fixes the Next.js 15 __next_viewport_boundary__
// hidden={null} vs hidden={true} hydration mismatch.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'Mark Calixto — AI Automation Specialist',
  description:
    'Digital Marketing & AI Automation Specialist with 8+ years of experience. Expert in GoHighLevel CRM, Make.com, Claude AI, and AI-powered web development.',
  keywords: [
    'AI Automation',
    'Digital Marketing',
    'GoHighLevel',
    'Make.com',
    'Claude AI',
    'Philippines',
    'Mark Calixto',
    'MBC Digital Marketing',
  ],
  openGraph: {
    title: 'Mark Calixto — AI Automation Specialist',
    description:
      'Ask my AI avatar anything about my work, projects, and how I can automate your business.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;800&family=Geist+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        {/*
          Inline theme script — runs before React hydrates, prevents flash of wrong theme.
          suppressHydrationWarning on <html> covers the class mismatch this causes.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme:dark)').matches;if(t==='dark'||(t===null&&d))document.documentElement.classList.add('dark')}catch(e){}`,
          }}
        />
      </head>
      {/* suppressHydrationWarning on body covers any extension-injected attributes */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
