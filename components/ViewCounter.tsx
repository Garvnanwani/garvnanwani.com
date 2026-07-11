import { useEffect } from 'react'
import useSWR from 'swr'
import fetcher from '@/lib/fetcher'

export default function ViewCounter({ slug }: { slug: string }) {
  const { data } = useSWR<{ total: number }>(`/api/views/${slug}`, fetcher)
  const views = Number(data?.total)

  useEffect(() => {
    fetch(`/api/views/${slug}`, { method: 'POST' })
  }, [slug])

  return `${views > 0 ? views.toLocaleString() : '–––'} views`
}
