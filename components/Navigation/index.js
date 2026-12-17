import Link from 'next/link'

import logo from '@/content/assets/logo.svg'
import styles from './Navigation.module.css'

const Navigation = () => {
  return (
    <nav className={styles.nav}>
      <div className={styles.logoName}>
        <Link href="/">مجتباست</Link>
      </div>
      <div>
        <ul>
          <li>
            <Link href="/">وبلاگ</Link>
          </li>
          <li>
            <a
              href="https://mojtabast.com/about"
              target="_blank"
              rel="noopener noreferrer"
            >
              درباره
            </a>
          </li>
          <li>
            <a href="https://mojtabast.com">
              <img src={logo.src} alt="Mojtabast Logo" />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
