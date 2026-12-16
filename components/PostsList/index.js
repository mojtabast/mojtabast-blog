import Post from '../Post'

const PostsList = ({ posts }) => {
  return (
    <section>
      {posts.map((post) => (
        <Post key={post.slug} isFull={false} data={post} />
      ))}
    </section>
  )
}

export default PostsList
