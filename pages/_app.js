import MDXComponents from '@/components/MDXComponents'
import { MDXProvider } from '@mdx-js/react'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from 'next-themes'
import '../styles/globals.css'
import 'atropos/css'

function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark">
      <MDXProvider components={ MDXComponents }>
        <Component { ...pageProps } />
        <Analytics />
      </MDXProvider>
    </ThemeProvider>
  )
}

export default MyApp
