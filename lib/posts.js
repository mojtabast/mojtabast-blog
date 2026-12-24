import fs from 'node:fs'
import path from 'node:path'
import { cache } from 'react'
import { VFile } from 'vfile'
import { matter } from 'vfile-matter'

import { markdownToHtml } from './markdown'
import { mdxToHtml } from './mdx'
import { mdxComponents } from '@/components/mdx'

const postsDir = path.join(process.cwd(), 'content/posts')

/**
 * Same formula as gatsby-transformer-remark's timeToRead: words / 265 wpm,
 * rounded, at least 1. Words are counted like lodash's _.words, which splits
 * Persian words at the zero-width non-joiner.
 */
export function readingTime(html) {
  const text = html.replace(/<[^>]*>/g, '').replace(/&[a-z]+;|&#\d+;/gi, ' ')
  const words = text.match(/[\p{L}\p{N}\p{M}]+/gu)?.length ?? 0
  return Math.max(1, Math.round(words / 265))
}

/** Parses 'YYYY-M-D' as a UTC date so formatting never shifts a day. */
export function parseDate(value) {
  const str =
    value instanceof Date ? value.toISOString().slice(0, 10) : String(value)
  const [y, m, d] = str.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

/** URL slug from frontmatter path, e.g. '/how-react-works' -> 'how-react-works' */
const toSlug = (p) => p.replace(/^\/+|\/+$/g, '')

/** A post is content/posts/<folder>/index.md or index.mdx. */
const findSource = (folder) =>
  ['index.mdx', 'index.md']
    .map((file) => path.join(postsDir, folder, file))
    .find((file) => fs.existsSync(file))

const loadPost = async (folder) => {
  const file = findSource(folder)
  const format = file.endsWith('.mdx') ? 'mdx' : 'md'
  const vfile = new VFile({ value: fs.readFileSync(file, 'utf8') })
  matter(vfile, { strip: true })
  const data = vfile.data.matter
  const content = String(vfile)
  const { html, sections } =
    format === 'mdx'
      ? await mdxToHtml(content, folder, mdxComponents)
      : await markdownToHtml(content, folder)
  return {
    folder,
    format,
    source: content,
    slug: toSlug(data.path),
    path: data.path,
    title: data.title,
    summary: data.summary,
    date: data.date,
    html,
    sections: data.outline === false ? [] : sections,
    timeToRead: readingTime(html),
  }
}

export const getAllPosts = cache(async () => {
  const folders = fs.readdirSync(postsDir).filter((f) => findSource(f))
  const posts = await Promise.all(folders.map(loadPost))
  return posts.sort((a, b) => parseDate(b.date) - parseDate(a.date))
})

export async function getPostBySlug(slug) {
  const posts = await getAllPosts()
  return posts.find((p) => p.slug === slug)
}
