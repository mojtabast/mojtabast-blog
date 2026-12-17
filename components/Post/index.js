import Link from 'next/link'

import { parseDate } from '@/lib/posts'
import { site } from '@/lib/site'
import styles from './Post.module.css'

/**
 * @param {{ data: { title: string, summary: string, date: string, path: string, timeToRead: number }, isFull?: boolean, children?: React.ReactNode }} props
 */
const Post = ({ data, isFull = true, children }) => {
  const date = parseDate(data.date).toLocaleDateString('fa-IR', {
    timeZone: 'UTC',
  })
  const { timeToRead, path, title } = data
  const postLink = site.siteUrl + path
  const share = {
    twitter: `https://twitter.com/intent/tweet?url=${postLink}&text=${title}&via=mojtabast_fa`,
    facebook: `https://www.facebook.com/sharer.php?u=${postLink}`,
    telegram: `tg://msg_url?url=${postLink}&text=${title}`,
  }

  return (
    <section className={styles.post}>
      <Link href={path}>
        {isFull ? (
          <h1 className="post-title">{title}</h1>
        ) : (
          <h2 className="post-title">{title}</h2>
        )}
      </Link>
      <div className={styles.info}>
        {timeToRead} دقیقه مطالعه - منتشر شده در {date}
      </div>
      {isFull ? (
        <>
          {children}
          <div className={styles.share}>
            <i>
              اگر این پست براتون مفید بوده می‌تونید با دوستانتون هم‌رسانی کنید:
            </i>
            <a href={share.twitter} target="_blank" rel="noopener noreferrer">
              توییتر
            </a>
            <a href={share.telegram} target="_blank" rel="noopener noreferrer">
              تلگرام
            </a>
            <a href={share.facebook} target="_blank" rel="noopener noreferrer">
              فیسبوک
            </a>
          </div>
        </>
      ) : (
        <p>{data.summary}</p>
      )}
    </section>
  )
}

export default Post
