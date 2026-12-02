import Image from 'next/image'
import Link from 'next/link'
import { socials } from '@/lib/site'

// The one orchestrated motion moment on the site (CSS keyframes in
// globals.css): the name rises out of its line boxes, then the rest settles.
const delay = (ms: number) => ({ style: { animationDelay: `${ms}ms` } })

const Header = () => {
  return (
    <section className="grid items-end gap-10 pt-10 pb-20 md:grid-cols-[1fr_auto] md:gap-14 md:pt-24 md:pb-28">
      <div>
        <h1 className="font-display text-[clamp(3.5rem,13vw,8.75rem)] font-extrabold leading-[0.86] tracking-[-0.045em] [font-stretch:88%]">
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="block animate-rise" {...delay(50)}>
              Garv
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="block animate-rise" {...delay(150)}>
              Nanwani<span className="text-accent">.</span>
            </span>
          </span>
        </h1>
        <div className="animate-settle" {...delay(450)}>
          <p className="mt-8 font-display text-2xl font-medium tracking-tight md:text-[1.75rem]">
            Tech Lead at Betatest Solutions
          </p>
          <p className="mt-4 max-w-xl font-serif text-xl leading-relaxed text-muted">
            I love designing and building full stack applications end to end,
            and lately I spend most of my time leading engineering and
            orchestrating AI agents to ship faster.
          </p>
        </div>
        <div
          className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-5 animate-settle"
          {...delay(600)}
        >
          <Link
            href="/contact"
            className="rounded-full bg-ink px-6 py-3 font-medium text-bg transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Contact me
          </Link>
          <ul className="flex items-center gap-1">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="grid h-10 w-10 place-items-center rounded-full text-xl text-muted transition-colors hover:bg-surface hover:text-accent"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div
        className="relative w-48 animate-settle md:w-72 lg:w-80"
        {...delay(250)}
      >
        <div
          aria-hidden
          className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] bg-accent md:translate-x-4 md:translate-y-4"
        />
        <Image
          src="/mypic.jpg"
          alt="Garv Nanwani"
          width={720}
          height={720}
          priority
          sizes="(min-width: 1024px) 320px, (min-width: 768px) 288px, 192px"
          className="relative aspect-square rounded-[2rem] object-cover"
        />
      </div>
    </section>
  )
}

export default Header
