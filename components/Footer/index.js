import Arrow from '@/components/Arrow'
import ThemeSwitch from '@/components/ThemeSwitch'
import { externalLinkProps } from '@/lib/arrow'
import { site } from '@/lib/site'
import styles from './Footer.module.css'

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <ul>
        <li>
          <a href="https://github.com/mojtabast" {...externalLinkProps()}>
            گیت‌هاب
            <Arrow />
          </a>
        </li>
        <li>
          <a href="https://www.youtube.com/@mojtabast" {...externalLinkProps()}>
            یوتیوب
            <Arrow />
          </a>
        </li>
        <li>
          <a href={site.social.mastodonUrl} {...externalLinkProps('me')}>
            ماستودون
            <Arrow />
          </a>
        </li>
        <li>
          <a href={`${site.siteUrl}/rss.xml`}>RSS</a>
        </li>
      </ul>
      <ThemeSwitch />
    </footer>
  )
}

export default Footer
