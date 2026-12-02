import Link from 'next/link'
import useSWR from 'swr'
import fetcher from '@/lib/fetcher'

type BlogPostProps = {
  title: string
  summary: string
  slug: string
  publishedAt?: string
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
    timeZone: 'UTC'
  })

const BlogPost = ({ title, summary, slug, publishedAt }: BlogPostProps) => {
  const { data } = useSWR<{ total: number }>(`/api/views/${slug}`, fetcher)
  const views = data?.total

  return (
    <Link
      href={`/blog/${slug}`}
      className="group grid gap-2 border-t border-line py-7 md:grid-cols-[10rem_1fr_auto] md:gap-8"
    >
      <p className="text-[0.95rem] text-muted">
        {publishedAt ? formatDate(publishedAt) : null}
      </p>
      <div>
        <h3 className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent">
          {title}
        </h3>
        <p className="mt-2 font-serif text-lg leading-relaxed text-muted">
          {summary}
        </p>
      </div>
      <p className="text-[0.95rem] text-muted md:text-right">
        {`${views ? views.toLocaleString() : '–––'} views`}
      </p>
    </Link>
  )
}

export default BlogPost
