import Link from 'next/link'
import NowPlaying from './NowPlaying'

const linkClass = 'text-muted transition-colors hover:text-ink'

const ExternalLink = ({ href, label }: { href: string; label: string }) => (
  <a
    className={linkClass}
    target="_blank"
    rel="noopener noreferrer"
    href={href}
  >
    {label}
  </a>
)

export default function Footer() {
  return (
    <footer className="mx-auto mt-16 w-full max-w-page px-5 pb-12 md:mt-20 md:px-8">
      <div className="border-t border-line pt-8">
        <NowPlaying />
        <div className="mt-10 grid grid-cols-2 gap-y-8 text-[0.95rem] sm:grid-cols-4">
          <div className="flex flex-col gap-3">
            <Link href="/" className={linkClass}>
              Home
            </Link>
            <Link href="/about" className={linkClass}>
              About
            </Link>
            <Link href="/blog" className={linkClass}>
              Blog
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <ExternalLink
              href="https://twitter.com/garvnanwani"
              label="Twitter"
            />
            <ExternalLink
              href="https://github.com/garvnanwani"
              label="GitHub"
            />
            <ExternalLink
              href="https://linkedin.com/in/garvnanwani"
              label="Linkedin"
            />
          </div>
          <div className="flex flex-col gap-3">
            <Link href="/uses" className={linkClass}>
              Uses
            </Link>
            <Link href="/contact" className={linkClass}>
              Contact
            </Link>
          </div>
          <p className="col-span-2 self-end text-sm text-muted sm:col-span-1 sm:text-right">
            © {new Date().getFullYear()} Garv Nanwani
          </p>
        </div>
      </div>
    </footer>
  )
}
