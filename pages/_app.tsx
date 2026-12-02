import { MDXProvider } from '@mdx-js/react'
import { Analytics } from '@vercel/analytics/next'
import type { AppProps } from 'next/app'
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Newsreader
} from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import MDXComponents from '@/components/MDXComponents'
import '../styles/globals.css'

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz', 'wdth'],
  variable: '--font-display'
})
const serif = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-serif'
})
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <MDXProvider components={MDXComponents}>
        <div
          className={`${display.variable} ${serif.variable} ${mono.variable} flex min-h-screen flex-col bg-bg font-sans text-ink`}
        >
          <Component {...pageProps} />
        </div>
        <Analytics />
      </MDXProvider>
    </ThemeProvider>
  )
}

export default MyApp
