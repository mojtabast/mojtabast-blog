import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeRaw from 'rehype-raw'
import rehypeShiki from '@shikijs/rehype'
import { transformerMetaHighlight } from '@shikijs/transformers'
import rehypeStringify from 'rehype-stringify'
import { visit } from 'unist-util-visit'

import { ARROW_PATH } from './arrow'
import { site } from './site'

/**
 * Gatsby's prismjs plugin accepted line highlights glued to the language,
 * e.g. ```jsx{2,7-9}. Split that into lang + meta so Shiki's
 * transformerMetaHighlight sees it.
 */
function remarkCodeMeta() {
  return (tree) => {
    visit(tree, 'code', (node) => {
      const match = node.lang && node.lang.match(/^([^{\s]+)(\{[\d,\s-]+\})$/)
      if (match) {
        node.lang = match[1]
        node.meta = [match[2], node.meta].filter(Boolean).join(' ')
      }
    })
  }
}

const isRelative = (url) => url && !/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(url)

/**
 * Rewrites images next to the post (e.g. `scope.jpg`) to the URL they are
 * copied to by scripts/copy-post-assets.mjs.
 */
function remarkPostImages({ folder }) {
  return (tree) => {
    visit(tree, 'image', (node) => {
      if (isRelative(node.url)) {
        node.url = `/posts/${encodeURIComponent(folder)}/${encodeURIComponent(
          decodeURIComponent(node.url)
        )}`
      }
    })
  }
}

/** Wraps code blocks in div.code-block. */
function rehypeCodeWrapper() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'pre' || !parent || index === undefined) return
      if (parent.properties?.className?.includes('code-block')) return
      parent.children[index] = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['code-block'] },
        children: [node],
      }
    })
  }
}

/**
 * Browsers drop a newline right after <pre>, so Prism/Gatsby never showed a
 * blank first line in a code block. Shiki renders it as an empty line. Remove
 * it after line highlighting, so the {1,3} line numbers keep counting it.
 */
const transformerDropLeadingBlankLine = {
  name: 'drop-leading-blank-line',
  code(node) {
    const [first, second] = node.children
    const isEmptyLine =
      first?.type === 'element' &&
      first.children.every((c) => c.type === 'text' && !c.value.trim())
    if (isEmptyLine && second?.type === 'text' && second.value === '\n') {
      node.children.splice(0, 2)
    }
  },
}

export function getRemarkPlugins(folder) {
  return [remarkGfm, remarkCodeMeta, [remarkPostImages, { folder }]]
}

export const rehypePlugins = [
  [
    rehypeShiki,
    {
      theme: 'night-owl',
      defaultLanguage: 'text',
      fallbackLanguage: 'text',
      transformers: [
        transformerMetaHighlight(),
        transformerDropLeadingBlankLine,
      ],
    },
  ],
  rehypeCodeWrapper,
]

const isEmptyText = (node) => node.type === 'text' && !node.value.trim()

/** Old posts mark anchors as `## <a id="x">Title</a>`; the id moves onto the heading. */
function rehypeHeadings() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (!/^h[1-6]$/.test(node.tagName)) return
      if (node.tagName === 'h1') node.tagName = 'h2'
      node.children = node.children.flatMap((child) => {
        const isAnchor =
          child.type === 'element' &&
          child.tagName === 'a' &&
          child.properties?.id &&
          !child.properties.href
        if (!isAnchor) return [child]
        node.properties.id ??= child.properties.id
        return child.children
      })
    })
  }
}

const textOf = (node) =>
  node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join('')

const slugify = (text) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[\s\u200c]+/g, '-')
    .replace(/[^\p{L}\p{N}\p{M}-]/gu, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')

function rehypeSections() {
  return (tree, file) => {
    const used = new Set()
    visit(tree, 'element', (node) => {
      if (node.properties?.id) used.add(String(node.properties.id))
    })

    const sections = []
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'h2') return
      const title = textOf(node).trim()
      if (!node.properties.id) {
        const base = slugify(title) || 'section'
        let id = base
        for (let n = 1; used.has(id); n += 1) id = `${base}-${n}`
        used.add(id)
        node.properties.id = id
      }
      sections.push({ id: String(node.properties.id), title })
    })
    file.data.sections = sections
  }
}

function rehypeExternalLinks() {
  const siteHost = new URL(site.siteUrl).host
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'a') return
      const href = String(node.properties?.href || '')
      if (!/^https?:\/\//i.test(href) || new URL(href).host === siteHost) return
      node.properties.target = '_blank'
      node.properties.rel = ['noopener']
      node.children.push({
        type: 'element',
        tagName: 'svg',
        properties: {
          className: ['arrow'],
          viewBox: '0 0 7 7',
          ariaHidden: 'true',
        },
        children: [
          {
            type: 'element',
            tagName: 'path',
            properties: { d: ARROW_PATH },
            children: [],
          },
        ],
      })
    })
  }
}

function rehypeFigures() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName === 'img' && parent?.type === 'root') {
        parent.children[index] = {
          type: 'element',
          tagName: 'figure',
          properties: {},
          children: [node],
        }
        return
      }
      if (node.tagName !== 'p') return
      const content = node.children.filter((child) => !isEmptyText(child))
      if (
        content.length === 1 &&
        content[0].type === 'element' &&
        content[0].tagName === 'img'
      ) {
        node.tagName = 'figure'
        node.children = content
      }
    })
  }
}

/** Must run after rehype-raw. */
export const rehypeContentPlugins = [
  rehypeHeadings,
  rehypeSections,
  rehypeExternalLinks,
  rehypeFigures,
]

export async function markdownToHtml(markdown, folder) {
  const file = await unified()
    .use(remarkParse)
    .use(getRemarkPlugins(folder))
    .use(remarkRehype, { allowDangerousHtml: true })
    // Highlight before rehype-raw: it re-parses the tree and drops code meta.
    .use(rehypePlugins)
    .use(rehypeRaw)
    .use(rehypeContentPlugins)
    .use(rehypeStringify)
    .process(markdown)
  return { html: String(file), sections: file.data.sections }
}
