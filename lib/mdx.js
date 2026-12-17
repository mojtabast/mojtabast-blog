import { evaluate } from '@mdx-js/mdx'
import * as runtime from 'react/jsx-runtime'

import { getRemarkPlugins, rehypePlugins } from './markdown'

/**
 * Compiles an .mdx post body to a React component. Uses the same
 * remark/rehype plugins as the .md pipeline, minus rehype-raw (MDX
 * handles HTML/JSX itself).
 */
export async function compileMdx(source, folder) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: getRemarkPlugins(folder),
    rehypePlugins,
  })
  return Content
}

/** Static HTML of an .mdx post, for RSS and reading time. */
export async function mdxToHtml(source, folder, components) {
  const { renderToStaticMarkup } = await import('react-dom/server')
  const Content = await compileMdx(source, folder)
  return (
    renderToStaticMarkup(runtime.jsx(Content, { components }))
      // React 19 hoists resource hints for <img>; they don't belong in a feed.
      .replace(/<link rel="preload"[^>]*\/>/g, '')
      .replace(/<!-- -->/g, '')
  )
}
