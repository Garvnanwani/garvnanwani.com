import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useTheme } from 'next-themes'
import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { HiOutlineMoon, HiOutlineSun } from 'react-icons/hi'
import { navLinks } from '@/lib/site'
import Footer from './Footer'

type ContainerProps = {
  children: ReactNode
  title?: string
  description?: string
  image?: string
  type?: string
  date?: string
}

const ThemeToggle = () => {
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  useEffect(() => setMounted(true), [])
  const isDark = resolvedTheme === 'dark'

  return (
    <button
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      type="button"
      className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-ink"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      {mounted &&
        (isDark ? (
          <HiOutlineSun className="h-4 w-4" />
        ) : (
          <HiOutlineMoon className="h-4 w-4" />
        ))}
    </button>
  )
}

const Container = ({ children, ...customMeta }: ContainerProps) => {
  const router = useRouter()
  const meta = {
    title: 'Garv Nanwani',
    description: `Tech Lead at Betatest Solutions.`,
    image: 'https://garvnanwani.com/og.jpg',
    type: 'website',
    ...customMeta
  }

  return (
    <>
      <Head>
        <title>{meta.title}</title>
        <meta name="robots" content="follow, index" />
        <meta content={meta.description} name="description" />
        <meta
          property="og:url"
          content={`https://garvnanwani.com${router.asPath}`}
        />
        <link
          rel="canonical"
          href={`https://garvnanwani.com${router.asPath}`}
        />
        <meta property="og:type" content={meta.type} />
        <meta property="og:site_name" content="Garv Nanwani" />
        <meta property="og:description" content={meta.description} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:image" content={meta.image} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@garvnanwani" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={meta.image} />
        {meta.date && (
          <meta property="article:published_time" content={meta.date} />
        )}
      </Head>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <nav className="sticky-nav">
        <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-5 py-4 md:px-8">
          <Link
            href="/"
            className="font-display text-lg font-bold tracking-tight"
            aria-label="Garv Nanwani, home"
          >
            Garv<span className="hidden sm:inline"> Nanwani</span>
            <span className="text-accent">.</span>
          </Link>
          <div className="flex items-center gap-1 sm:gap-2">
            {navLinks.map(({ href, label }) => {
              const active =
                router.pathname === href ||
                router.pathname.startsWith(`${href}/`)
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-2 py-1.5 text-sm transition-colors sm:px-3 sm:text-[0.95rem] ${
                    href === '/contact' ? 'hidden sm:inline-block' : ''
                  } ${
                    active
                      ? 'bg-surface text-ink shadow-[inset_0_0_0_1px_var(--line)]'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {label}
                </Link>
              )
            })}
            <span className="ml-1 sm:ml-2">
              <ThemeToggle />
            </span>
          </div>
        </div>
      </nav>
      <main
        id="main"
        className="mx-auto flex w-full max-w-page flex-1 flex-col px-5 md:px-8"
      >
        {children}
      </main>
      <Footer />
    </>
  )
}

export default Container
