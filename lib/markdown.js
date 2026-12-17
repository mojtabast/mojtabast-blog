import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeRaw from 'rehype-raw'
import rehypeShiki from '@shikijs/rehype'
import { transformerMetaHighlight } from '@shikijs/transformers'
import rehypeStringify from 'rehype-stringify'
import { visit } from 'unist-util-visit'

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

/** Wraps code blocks in div.gatsby-highlight so the original styles apply. */
function rehypeCodeWrapper() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'pre' || !parent || index === undefined) return
      if (parent.properties?.className?.includes('gatsby-highlight')) return
      parent.children[index] = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['gatsby-highlight'] },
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

export async function markdownToHtml(markdown, folder) {
  const file = await unified()
    .use(remarkParse)
    .use(getRemarkPlugins(folder))
    .use(remarkRehype, { allowDangerousHtml: true })
    // Highlight before rehype-raw: it re-parses the tree and drops code meta.
    .use(rehypePlugins)
    .use(rehypeRaw)
    .use(rehypeStringify)
    .process(markdown)
  return String(file)
}
