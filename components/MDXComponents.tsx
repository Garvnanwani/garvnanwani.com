import Link from 'next/link'
import type { AnchorHTMLAttributes } from 'react'

const CustomLink = (props: AnchorHTMLAttributes<HTMLAnchorElement>) => {
  const href = props.href
  const isInternalLink = href && (href.startsWith('/') || href.startsWith('#'))

  if (isInternalLink) {
    return <Link {...props} href={href} />
  }

  return <a target="_blank" rel="noopener noreferrer" {...props} />
}

const MDXComponents = {
  a: CustomLink
}

export default MDXComponents
