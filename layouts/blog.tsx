import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { formatDate } from '@/components/BlogPost'
import Container from '@/components/Container'
import ViewCounter from '@/components/ViewCounter'
import type { FrontMatter } from '@/lib/types'

type BlogLayoutProps = {
  children: ReactNode
  frontMatter: FrontMatter
}

export default function BlogLayout({ children, frontMatter }: BlogLayoutProps) {
  return (
    <Container
      title={`${frontMatter.title} – Garv nanwani`}
      description={frontMatter.summary}
      image={`https://garvnanwani.com${frontMatter.image}`}
      date={new Date(frontMatter.publishedAt).toISOString()}
      type="article"
    >
      <article className="mx-auto w-full max-w-[44rem]">
        <header className="pt-12 pb-8 md:pt-20">
          <Link
            href="/blog"
            className="link text-[0.95rem] text-muted hover:text-ink"
          >
            Blog
          </Link>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-6xl">
            {frontMatter.title}
          </h1>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-y border-line py-4 text-[0.95rem] text-muted">
            <div className="flex items-center gap-3">
              <Image
                alt=""
                height={28}
                width={28}
                src="/mypic.jpg"
                className="rounded-full"
              />
              <p>
                <span className="text-ink">
                  {frontMatter.by}
                  Garv nanwani
                </span>
                {' / '}
                <time dateTime={frontMatter.publishedAt}>
                  {formatDate(frontMatter.publishedAt)}
                </time>
              </p>
            </div>
            <p>
              {frontMatter.readingTime.text}
              {' / '}
              <ViewCounter slug={frontMatter.slug ?? ''} />
            </p>
          </div>
        </header>
        <div className="prose max-w-none">{children}</div>
      </article>
    </Container>
  )
}
