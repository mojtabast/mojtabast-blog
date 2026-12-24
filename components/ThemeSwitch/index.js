'use client'

import { useSyncExternalStore } from 'react'

import { THEME_STORAGE_KEY } from '@/lib/theme'
import styles from './ThemeSwitch.module.css'

const OPTIONS = [
  { value: 'system', label: 'سیستم' },
  { value: 'light', label: 'روشن' },
  { value: 'dark', label: 'تاریک' },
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
      {OPTIONS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className={styles.option}
          data-value={value}
          aria-pressed={theme === null ? undefined : theme === value}
          onClick={() => setTheme(value)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
