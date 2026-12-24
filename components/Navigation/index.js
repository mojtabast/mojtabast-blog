import Link from 'next/link'

import { site } from '@/lib/site'
import styles from './Navigation.module.css'

const Navigation = ({ isBlogPage = false }) => {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="https://mojtabast.com">
        <svg
          className={styles.logo}
          viewBox="0 0 49.927 48.852"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M44.427,5.5v37.852H5.5V5.5H44.427 M49.927,0h-5.5H5.5H0v5.5v37.852v5.5h5.5h38.927h5.5v-5.5V5.5V0L49.927,0z" />
          <path d="M24.89,30.827h0.111l6.94-19.909h7.068v27.016h-5.418V19.49l-0.111-0.019L26.8,37.934h-3.673l-6.68-18.5l-0.111,0.019 v18.481h-5.418V10.918h7.106L24.89,30.827z" />
        </svg>
        <span>{site.name}</span>
      </a>
      <nav className={styles.nav} aria-label="اصلی">
        <Link href="/" aria-current={isBlogPage ? 'page' : undefined}>
          وبلاگ
        </Link>
      </nav>
    </header>
  )
}

export default Navigation
