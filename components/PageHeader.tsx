import type { ReactNode } from 'react'

const PageHeader = ({
  title,
  children
}: {
  title: string
  children?: ReactNode
}) => (
  <header className="pt-12 pb-10 md:pt-20 md:pb-14">
    <h1 className="font-display text-5xl font-bold tracking-[-0.035em] [font-stretch:92%] md:text-7xl">
      {title}
    </h1>
    {children && (
      <div className="mt-6 max-w-2xl font-serif text-xl leading-relaxed text-muted">
        {children}
      </div>
    )}
  </header>
)

export default PageHeader
