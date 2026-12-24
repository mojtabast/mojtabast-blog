import { evaluate } from '@mdx-js/mdx'
import * as runtime from 'react/jsx-runtime'
import { VFile } from 'vfile'

import {
  getRemarkPlugins,
  rehypeContentPlugins,
  rehypePlugins,
} from './markdown'

/**
 * Compiles an .mdx post body to a React component. Uses the same
 * remark/rehype plugins as the .md pipeline, minus rehype-raw (MDX
 * handles HTML/JSX itself).
 */
export async function compileMdx(source, folder) {
  const file = new VFile({ value: source })
  const { default: Content } = await evaluate(file, {
    ...runtime,
    remarkPlugins: getRemarkPlugins(folder),
    rehypePlugins: [...rehypePlugins, ...rehypeContentPlugins],
  })
  return { Content, sections: file.data.sections }
}

/** Static HTML of an .mdx post, for RSS and reading time. */
export async function mdxToHtml(source, folder, components) {
  const { renderToStaticMarkup } = await import('react-dom/server')
  const { Content, sections } = await compileMdx(source, folder)
  const html = renderToStaticMarkup(runtime.jsx(Content, { components }))
    // React 19 hoists resource hints for <img>; they don't belong in a feed.
    .replace(/<link rel="preload"[^>]*\/>/g, '')
    .replace(/<!-- -->/g, '')
  return { html, sections }
}
