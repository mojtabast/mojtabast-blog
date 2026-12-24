import Post from '../Post'
import styles from './PostsList.module.css'

const PostsList = ({ posts }) => {
  return (
    <main className={styles.posts}>
      {posts.map((post) => (
        <Post key={post.slug} isFull={false} data={post} />
      ))}
    </main>
  )
}

export default PostsList
