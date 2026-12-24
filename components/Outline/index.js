'use client'

import { useEffect, useRef, useState } from 'react'

import PixelIcon from '@/components/PixelIcon'
import styles from './Outline.module.css'

const MIN_SECTIONS = 3
const READING_LINE = 140
const TITLE = 'فهرست مطالب'

const fa = (n) => n.toLocaleString('fa-IR')

function findCurrent(headings) {
  const { scrollTop, clientHeight, scrollHeight } = document.scrollingElement
  if (scrollTop > 0 && scrollTop + clientHeight >= scrollHeight - 2) {
    return headings.length - 1
  }
  return headings.findLastIndex(
    (h) => h.getBoundingClientRect().top < READING_LINE
  )
}

const List = ({ sections, current, className }) => (
  <ol className={className}>
    {sections.map(({ id, title }, index) => (
      <li key={id}>
        <a
          href={`#${id}`}
          aria-current={index === current ? 'true' : undefined}
        >
          <span>{title}</span>
        </a>
      </li>
    ))}
  </ol>
)

export default function Outline({ sections }) {
  const navRef = useRef(null)
  const detailsRef = useRef(null)
  const summaryRef = useRef(null)
  const [current, setCurrent] = useState(-1)
  const [stuck, setStuck] = useState(false)
  const show = sections.length >= MIN_SECTIONS

  useEffect(() => {
    if (!show) return
    const nav = navRef.current
    const details = detailsRef.current
    const headings = sections
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    const update = () => {
      setStuck(window.scrollY > 0 && nav.getBoundingClientRect().top <= 0.5)
      setCurrent(findCurrent(headings))
    }
    const onKeyDown = (e) => {
      if (e.key !== 'Escape' || !details.open) return
      details.open = false
      summaryRef.current.focus()
    }
    const onPointerDown = (e) => {
      if (!details.contains(e.target)) details.open = false
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [show, sections])

  if (!show) return null

  const started = current >= 0

  return (
    <nav
      ref={navRef}
      className={styles.outline}
      aria-label={TITLE}
      data-stuck={stuck || undefined}
    >
      <details
        ref={detailsRef}
        onClick={(e) => {
          if (e.target.closest('a')) detailsRef.current.open = false
        }}
      >
        <summary ref={summaryRef} data-current={started || undefined}>
          <span className={styles.now}>
            {started ? sections[current].title : TITLE}
          </span>
          <span className={styles.count}>
            {started
              ? `${fa(current + 1)} از ${fa(sections.length)}`
              : `${fa(sections.length)} بخش`}
          </span>
          <PixelIcon name="plus" className={styles.plus} />
          <PixelIcon name="minus" className={styles.minus} />
        </summary>
        <List sections={sections} current={current} />
      </details>
      <div className={styles.margin}>
        <p className={styles.label}>{TITLE}</p>
        <List sections={sections} current={current} />
      </div>
    </nav>
  )
}
