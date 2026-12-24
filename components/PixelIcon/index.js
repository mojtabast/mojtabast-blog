import styles from './PixelIcon.module.css'

const PATHS = {
  back: 'M0 3h7v1h-7z M1 2h1v1h-1z M2 1h1v1h-1z M3 0h1v1h-1z M1 4h1v1h-1z M2 5h1v1h-1z M3 6h1v1h-1z',
  plus: 'M3 0h1v7h-1z M0 3h7v1h-7z',
  minus: 'M0 3h7v1h-7z',
}

const PixelIcon = ({ name, className = '' }) => (
  <svg
    className={`${styles.icon} ${className}`}
    viewBox="0 0 7 7"
    aria-hidden="true"
  >
    <path d={PATHS[name]} />
  </svg>
)

export default PixelIcon
