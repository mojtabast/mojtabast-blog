import Link from 'next/link'

import Arrow from '@/components/Arrow'
import Outline from '@/components/Outline'
import PixelIcon from '@/components/PixelIcon'
import { externalLinkProps } from '@/lib/arrow'
import { parseDate } from '@/lib/posts'
import { site } from '@/lib/site'
import styles from './Post.module.css'

const dateFormat = new Intl.DateTimeFormat('fa-IR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

const Meta = ({ date, timeToRead }) => {
  const parsed = parseDate(date)
  return (
    <div className="meta">
      <time dateTime={parsed.toISOString().slice(0, 10)}>
        {dateFormat.format(parsed)}
      </time>
      <span>{timeToRead.toLocaleString('fa-IR')} دقیقه مطالعه</span>
    </div>
  )
}

/**
 * @param {{ data: { title: string, summary: string, date: string, path: string, timeToRead: number }, isFull?: boolean, children?: React.ReactNode }} props
 */
const Post = ({ data, isFull = true, children }) => {
  const { timeToRead, path, title, date } = data

  if (!isFull) {
    return (
      <article className={styles.item}>
        <h2>
          <Link href={path}>{title}</Link>
        </h2>
        <Meta date={date} timeToRead={timeToRead} />
        <p>{data.summary}</p>
      </article>
    )
  }

  const postLink = site.siteUrl + path
  const share = [
    {
      label: 'توییتر',
      href: `https://twitter.com/intent/tweet?url=${postLink}&text=${title}&via=mojtabast`,
    },
    { label: 'تلگرام', href: `tg://msg_url?url=${postLink}&text=${title}` },
    {
      label: 'فیسبوک',
      href: `https://www.facebook.com/sharer.php?u=${postLink}`,
    },
  ]

  return (
    <main>
      <header className={styles.header}>
        <div className={styles.title}>
          <Link className={styles.back} href="/" aria-label="بازگشت به وبلاگ">
            <PixelIcon name="back" />
          </Link>
          <h1>{title}</h1>
        </div>
        <Meta date={date} timeToRead={timeToRead} />
      </header>
      <div className={styles.body}>
        <Outline sections={data.sections} />
        {children}
      </div>
      <aside className={styles.share}>
        <p>اگر این پست براتون مفید بوده می‌تونید با دوستانتون هم‌رسانی کنید:</p>
        {share.map(({ label, href }) => (
          <a key={label} href={href} {...externalLinkProps()}>
            {label}
            <Arrow />
          </a>
        ))}
      </aside>
    </main>
  )
}

export default Post
