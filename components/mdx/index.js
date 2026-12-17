import styles from './Callout.module.css'

export function Callout({ children }) {
  return <div className={styles.callout}>{children}</div>
}

/**
 * Components available in every .mdx post without importing them.
 * Add new ones here.
 */
export const mdxComponents = {
  Callout,
}
