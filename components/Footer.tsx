import Link from 'next/link'
import type { ReactNode } from 'react'
import NowPlaying from './NowPlaying'

const ExternalLink = ({
  href,
  children
}: {
  href: string
  children: ReactNode
}) => (
  <a
    className="text-gray-500 transition hover:text-gray-600"
    target="_blank"
    rel="noopener noreferrer"
    href={href}
  >
    {children}
  </a>
)

export default function Footer() {
  return (
    <footer className="flex flex-col items-start justify-center w-full max-w-6xl mx-auto mt-10 md:mt-20">
      <hr className="w-full mb-8 border-gray-500 border-1" />
      <NowPlaying />
      <div className="grid w-full max-w-6xl grid-cols-3 gap-4 pb-16 mx-auto text-center">
        <div className="flex flex-col space-y-4">
          <Link
            href="/"
            className="text-gray-500 transition hover:text-gray-600"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-gray-500 transition hover:text-gray-600"
          >
            About
          </Link>
          <Link
            href="/blog"
            className="text-gray-500 transition hover:text-gray-600"
          >
            Blog
          </Link>
        </div>
        <div className="flex flex-col space-y-4">
          <ExternalLink href="https://twitter.com/garvnanwani">
            Twitter
          </ExternalLink>
          <ExternalLink href="https://github.com/garvnanwani">
            GitHub
          </ExternalLink>
          <ExternalLink href="https://linkedin.com/in/garvnanwani">
            Linkedin
          </ExternalLink>
        </div>
        <div className="flex flex-col space-y-4">
          <Link
            href="/uses"
            className="text-gray-500 transition hover:text-gray-600"
          >
            Uses
          </Link>
          <Link
            href="/contact"
            className="text-gray-500 transition hover:text-gray-600"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  )
}
