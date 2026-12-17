import { notFound } from 'next/navigation'

import Navigation from '@/components/Navigation'
import Post from '@/components/Post'
import Footer from '@/components/Footer'
import { mdxComponents } from '@/components/mdx'
import { compileMdx } from '@/lib/mdx'
import { getAllPosts, getPostBySlug } from '@/lib/posts'
import { site } from '@/lib/site'

export const dynamicParams = false

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      url: site.siteUrl + post.path,
    },
    twitter: {
      card: 'summary',
      creator: site.social.twitter,
      title: post.title,
      description: post.summary,
    },
  }
}

export default async function PostPage({ params }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()

  let body
  if (post.format === 'mdx') {
    const Content = await compileMdx(post.source, post.folder)
    body = (
      <div className="post-body">
        <Content components={mdxComponents} />
      </div>
    )
  } else {
    body = (
      <div
        className="post-body"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
    )
  }

  return (
    <>
      <Navigation />
      <div className="page-content">
        <Post data={post} isFull>
          {body}
        </Post>
      </div>
      <Footer />
    </>
  )
}
