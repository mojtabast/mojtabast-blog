import { Feed } from 'feed'

import { getAllPosts, parseDate } from '@/lib/posts'
import { site } from '@/lib/site'

export const dynamic = 'force-static'

const absolutize = (html) =>
  html
    .replace(/<svg class="arrow"[\s\S]*?<\/svg>/g, '')
    .replace(/href="\//g, `href="${site.siteUrl}/`)
    .replace(/src="\//g, `src="${site.siteUrl}/`)

export async function GET() {
  const posts = await getAllPosts()

  const feed = new Feed({
    title: 'Mojtabast Blog RSS Feed',
    description: site.description,
    id: site.siteUrl,
    link: site.siteUrl,
    language: 'fa',
    favicon: `${site.siteUrl}/icon.png`,
    copyright: `© ${site.name}`,
    updated: posts.length ? parseDate(posts[0].date) : undefined,
  })

  for (const post of posts) {
    const url = site.siteUrl + post.path
    const footer = `<div style="margin-top=55px; font-style: italic;">این پست در وبلاگ مجتباست منتشرشده که می‌تونید کاملش <a href="${url}">رو با کلیک روی این لینک بخونید.</a></div>`

    feed.addItem({
      title: post.title,
      id: url,
      link: url,
      description: post.summary,
      content: absolutize(post.html) + footer,
      date: parseDate(post.date),
    })
  }

  return new Response(feed.rss2(), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
