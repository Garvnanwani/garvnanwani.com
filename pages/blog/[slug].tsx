import type { GetStaticPaths, GetStaticProps } from 'next'
import { MDXRemote, type MDXRemoteSerializeResult } from 'next-mdx-remote'
import MDXComponents from '@/components/MDXComponents'
import BlogLayout from '@/layouts/blog'
import { getFileBySlug, getFiles } from '@/lib/mdx'
import type { FrontMatter } from '@/lib/types'

type BlogProps = {
  mdxSource: MDXRemoteSerializeResult
  frontMatter: FrontMatter
}

export default function Blog({ mdxSource, frontMatter }: BlogProps) {
  return (
    <BlogLayout frontMatter={frontMatter}>
      <MDXRemote {...mdxSource} components={MDXComponents} />
    </BlogLayout>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getFiles('blog')

  return {
    paths: posts.map((p) => ({ params: { slug: p.replace(/\.mdx/, '') } })),
    fallback: false
  }
}

export const getStaticProps: GetStaticProps<BlogProps> = async ({ params }) => {
  const post = await getFileBySlug('blog', params?.slug as string)

  return { props: { ...post } }
}
