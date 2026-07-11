import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { serialize } from 'next-mdx-remote/serialize'
import readingTime from 'reading-time'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypePrism from 'rehype-prism-plus'
import rehypeSlug from 'rehype-slug'
import type { FrontMatter } from './types'

const root = process.cwd()

export async function getFiles(type: string): Promise<string[]> {
  return fs.readdirSync(path.join(root, 'data', type))
}

export async function getFileBySlug(type: string, slug?: string) {
  const source = slug
    ? fs.readFileSync(path.join(root, 'data', type, `${slug}.mdx`), 'utf8')
    : fs.readFileSync(path.join(root, 'data', `${type}.mdx`), 'utf8')

  const { data, content } = matter(source)
  const mdxSource = await serialize(content, {
    mdxOptions: {
      remarkPlugins: [],
      rehypePlugins: [
        rehypeSlug,
        [rehypeAutolinkHeadings, { properties: { className: ['anchor'] } }],
        rehypePrism
      ]
    }
  })

  return {
    mdxSource,
    frontMatter: {
      wordCount: content.split(/\s+/gu).length,
      readingTime: readingTime(content),
      slug: slug ?? '',
      ...data
    } as unknown as FrontMatter
  }
}

export async function getAllFilesFrontMatter(
  type: string
): Promise<FrontMatter[]> {
  const files = fs.readdirSync(path.join(root, 'data', type))

  return files.map((postSlug) => {
    const source = fs.readFileSync(
      path.join(root, 'data', type, postSlug),
      'utf8'
    )
    const { data } = matter(source)

    return {
      ...data,
      slug: postSlug.replace('.mdx', '')
    } as unknown as FrontMatter
  })
}
