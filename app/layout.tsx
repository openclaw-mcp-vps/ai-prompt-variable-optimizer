import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Prompt Variable Optimizer — A/B Test Prompts Automatically',
  description: 'Identify variables in AI prompts and automatically run A/B tests to find optimal values for better AI outputs. Built for AI product teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4f093541-b827-4c94-b58e-6a0d717e912b"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
