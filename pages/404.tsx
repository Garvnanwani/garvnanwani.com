import Link from 'next/link'
import Container from '@/components/Container'
import PageHeader from '@/components/PageHeader'

export default function PageNotFound() {
  return (
    <Container title="404 - Garv Nanwani">
      <PageHeader title="404">
        <p>You just want to go to a page that does not exist....</p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-full bg-ink px-6 py-3 font-display text-base font-medium text-bg"
        >
          Go home
        </Link>
      </PageHeader>
    </Container>
  )
}
