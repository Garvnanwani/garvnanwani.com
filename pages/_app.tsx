import { MDXProvider } from '@mdx-js/react'
import { Analytics } from '@vercel/analytics/next'
import type { AppProps } from 'next/app'
import { ThemeProvider } from 'next-themes'
import MDXComponents from '@/components/MDXComponents'
import '../styles/globals.css'
import 'atropos/css'

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark">
      <MDXProvider components={MDXComponents}>
        <Component {...pageProps} />
        <Analytics />
      </MDXProvider>
    </ThemeProvider>
  )
}

export default MyApp
