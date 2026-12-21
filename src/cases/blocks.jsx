import { useEffect, useId, useRef, useState } from 'react'
import { parseSize } from './markdown'
import './blocks.css'

// Reusable case study blocks. Colours come from --case-* variables so each
// case can theme them (see watch-party.css); defaults match the site.

function EyeSlashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
      <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" />
      <circle cx="8" cy="8" r="2" />
      <path d="M2 14 14 2" />
    </svg>
  )
}

function ImageComing({ alt }) {
  return <span className="case-img-missing">Image coming: {alt}</span>
}

export function StatRow({ items }) {
  return (
    <ul className="case-stats">
      {items.map((s) => (
        <li key={s.label}>
          <span className="case-stat-value">{s.value}</span>{' '}
          <span className="case-stat-label">{s.label}</span>
        </li>
      ))}
    </ul>
  )
}

// Draggable comparison. Uses a native range input, so it works with mouse,
// touch and arrow keys. Under 600px the two images stack instead.
export function BeforeAfter({ before, after, alt, size }) {
  const [pos, setPos] = useState(50)
  const [missing, setMissing] = useState(false)
  if (missing) return <ImageComing alt={alt} />
  const dims = parseSize(size)

  return (
    <figure className="case-ba" style={{ '--pos': `${pos}%` }}>
      <div className="case-ba-stage">
        <span className="case-ba-label case-ba-label-before" aria-hidden="true">Before</span>
        <img className="case-ba-before" src={before} alt="Before" {...dims} loading="lazy" decoding="async" onError={() => setMissing(true)} />
        <span className="case-ba-label case-ba-label-after" aria-hidden="true">After</span>
        <img className="case-ba-after" src={after} alt="After" {...dims} loading="lazy" decoding="async" onError={() => setMissing(true)} />
        <div className="case-ba-handle" aria-hidden="true" />
        <input
          type="range"
          className="case-ba-range"
          min="0"
          max="100"
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare before and after"
          aria-valuetext={`${100 - pos}% of the after image showing`}
        />
      </div>
      <figcaption>{alt}</figcaption>
    </figure>
  )
}

// A wide strip on desktop (to compare everything at a glance); on small
// screens the same set as single images in a swipeable, keyboard-scrollable row.
export function Gallery({ strip, images = '', captions = '', alt, stripSize, itemSize }) {
  const srcs = images.split(',').map((s) => s.trim()).filter(Boolean)
  const names = captions.split('|').map((s) => s.trim())
  return (
    <figure className={`case-gallery${strip ? ' has-strip' : ''}`}>
      {strip && <img className="case-gallery-strip" src={strip} alt={alt} {...parseSize(stripSize)} loading="lazy" decoding="async" />}
      <div className="case-gallery-row" role="region" aria-label={alt} tabIndex={0}>
        {srcs.map((src, i) => (
          <figure key={src} className="case-gallery-item">
            <img src={src} alt={names[i] || ''} {...parseSize(itemSize)} loading="lazy" decoding="async" />
            {names[i] && <figcaption aria-hidden="true">{names[i]}</figcaption>}
          </figure>
        ))}
      </div>
    </figure>
  )
}

function PlayPauseIcon({ playing }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">
      {playing
        ? <path d="M3 2h4v12H3zM9 2h4v12H9z" />
        : <path d="M4 2l10 6-10 6z" />}
    </svg>
  )
}

// Looping, muted demo clip. Plays only while on screen, never autoplays for
// people who prefer reduced motion, and always has a pause button
// (WCAG 2.2.2: moving content longer than 5 s must be pausable).
export function Video({ src, poster, alt, size }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [missing, setMissing] = useState(false)
  const userPaused = useRef(
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const v = ref.current
    if (!v || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !userPaused.current) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.4 })
    io.observe(v)
    return () => io.disconnect()
  }, [missing])

  if (missing) return <ImageComing alt={alt} />

  const toggle = () => {
    const v = ref.current
    if (v.paused) {
      userPaused.current = false
      v.play().catch(() => {})
    } else {
      userPaused.current = true
      v.pause()
    }
  }

  return (
    <figure className="case-video">
      <div className="case-video-stage">
        <video
          ref={ref}
          src={src}
          poster={poster}
          {...parseSize(size)}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setMissing(true)}
        />
        <button
          type="button"
          className="case-video-btn"
          onClick={toggle}
          aria-label={playing ? 'Pause video' : 'Play video'}
          title={playing ? 'Pause' : 'Play'}
        >
          <PlayPauseIcon playing={playing} />
        </button>
      </div>
      <figcaption>{alt}</figcaption>
    </figure>
  )
}

// Blurred until revealed. While hidden, the text is also hidden from screen
// readers and keyboard (inert), so nobody gets spoiled by accident.
export function SpoilerBlur({ html }) {
  const [shown, setShown] = useState(false)
  const id = useId()
  return (
    <div className={`case-spoiler${shown ? ' is-shown' : ''}`}>
      <div
        id={id}
        className="case-spoiler-content"
        aria-hidden={!shown}
        inert={!shown}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <button
        type="button"
        className="case-spoiler-btn"
        aria-expanded={shown}
        aria-controls={id}
        onClick={() => setShown((s) => !s)}
      >
        <EyeSlashIcon />
        {shown ? 'Hide spoiler' : 'Tap to see spoiler'}
      </button>
    </div>
  )
}

export function Callout({ html }) {
  return <p className="case-callout" dangerouslySetInnerHTML={{ __html: html }} />
}

export function FinePrint({ lines }) {
  return (
    <footer className="case-fineprint">
      {lines.map((line) => <p key={line}>{line}</p>)}
    </footer>
  )
}
