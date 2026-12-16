import Navigation from '@/components/Navigation'
import PostsList from '@/components/PostsList'
import Footer from '@/components/Footer'
import { getAllPosts } from '@/lib/posts'

export default async function IndexPage() {
  const posts = await getAllPosts()

  return (
    <>
      <Navigation />
      <div className="page-content">
        <PostsList posts={posts} />
      </div>
      <Footer />
    </>
  )
}
