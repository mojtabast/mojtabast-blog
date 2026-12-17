'use client'

import { useSyncExternalStore } from 'react'

import { THEME_STORAGE_KEY } from '@/lib/theme'
import styles from './ThemeSwitch.module.css'

const OPTIONS = [
  { value: 'system', label: 'سیستم', icon: MonitorIcon },
  { value: 'light', label: 'روشن', icon: SunIcon },
  { value: 'dark', label: 'تاریک', icon: MoonIcon },
]

const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  const onStorage = (e) => {
    if (e.key !== THEME_STORAGE_KEY) return
    const t = e.newValue
    applyTheme(t === 'light' || t === 'dark' ? t : 'system')
    listener()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

function readTheme() {
  const t = document.documentElement.dataset.theme
  return t === 'light' || t === 'dark' ? t : 'system'
}

function applyTheme(theme) {
  const root = document.documentElement
  if (theme === 'system') delete root.dataset.theme
  else root.dataset.theme = theme
}

function setTheme(theme) {
  applyTheme(theme)
  try {
    if (theme === 'system') localStorage.removeItem(THEME_STORAGE_KEY)
    else localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {}
  listeners.forEach((l) => l())
}

export default function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => null)

  return (
    <div className={styles.switch} role="group" aria-label="پوسته">
      {OPTIONS.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          className={styles.option}
          data-value={value}
          aria-label={label}
          title={label}
          aria-pressed={theme === null ? undefined : theme === value}
          onClick={() => setTheme(value)}
        >
          <Icon />
        </button>
      ))}
    </div>
  )
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

function MonitorIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  )
}
