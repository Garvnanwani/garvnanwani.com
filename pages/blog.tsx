import { useState } from 'react'
import { HiOutlineSearch } from 'react-icons/hi'
import BlogPost from '@/components/BlogPost'
import Container from '@/components/Container'
import PageHeader from '@/components/PageHeader'
import { getAllFilesFrontMatter } from '@/lib/mdx'
import type { FrontMatter } from '@/lib/types'

const sectionTitle = 'mt-14 mb-2 font-display text-sm font-semibold text-muted'

export default function Blog({ posts }: { posts: FrontMatter[] }) {
  const [searchValue, setSearchValue] = useState('')
  const filteredBlogPosts = posts
    .sort(
      (a, b) =>
        Number(new Date(b.publishedAt)) - Number(new Date(a.publishedAt))
    )
    .filter((frontMatter) =>
      frontMatter.title.toLowerCase().includes(searchValue.toLowerCase())
    )

  return (
    <Container
      title="Blog - Garv nanwani"
      description="Thoughts on the software industry, programming, tech, and my personal life."
    >
      <PageHeader title="Blog">
        <p className="mb-3">
          {`Here you can find all my blogs that I have written since 2020, mostly about web development, blockchain, crypto and life.
              In total, I've written ${posts.length} articles on this site.`}
        </p>
        <p>Use the search below to filter them by title.</p>
      </PageHeader>
      <div className="relative max-w-xl">
        <label htmlFor="search" className="sr-only">
          Search articles
        </label>
        <HiOutlineSearch
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-muted"
        />
        <input
          id="search"
          type="text"
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Search articles"
          className="block w-full rounded-full border border-line bg-surface py-3 pr-5 pl-12 text-ink placeholder:text-muted focus:border-accent focus:outline-none"
        />
      </div>
      {!searchValue && (
        <>
          <h2 className={sectionTitle}>Most Popular</h2>
          <BlogPost
            title="First Blog Post"
            summary="This is my first blog post ever"
            slug="first-blog-post"
          />
        </>
      )}
      <h2 className={sectionTitle}>All Posts</h2>
      {!filteredBlogPosts.length && (
        <p className="border-t border-line py-7 text-muted">No posts found.</p>
      )}
      {filteredBlogPosts.map((frontMatter) => (
        <BlogPost key={frontMatter.title} {...frontMatter} />
      ))}
    </Container>
  )
}

export async function getStaticProps() {
  const posts = await getAllFilesFrontMatter('blog')

  return { props: { posts } }
}
