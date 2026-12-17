import Link from 'next/link'

import { site } from '@/lib/site'
import ThemeSwitch from '@/components/ThemeSwitch'
import styles from './Footer.module.css'

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <ul>
        <li>
          <Link href="/">وبلاگ</Link>
        </li>
        <li>
          <a
            href="https://github.com/mojtabast"
            target="_blank"
            rel="noopener noreferrer"
          >
            گیت‌هاب
          </a>
        </li>
        <li>
          <a
            href="https://twitter.com/mojtabast"
            target="_blank"
            rel="noopener noreferrer"
          >
            توییتر
          </a>
        </li>
        <li>
          <a
            href={site.social.mastodonUrl}
            target="_blank"
            rel="me noopener noreferrer"
          >
            ماستودون
          </a>
        </li>
        <li>
          <a
            href="https://01.mojtabast.com/rss.xml"
            target="_blank"
            rel="noopener noreferrer"
          >
            RSS
          </a>
        </li>
      </ul>
      <ThemeSwitch />
    </footer>
  )
}

export default Footer
