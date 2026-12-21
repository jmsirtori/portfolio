import { useEffect, useRef } from 'react'
import TitleBar from '../components/TitleBar'

// Modal window shared by every case study: retro title bar, focus trap,
// Escape to close, background scroll lock, focus returned on close.
export default function CaseWindow({ titleId, title, onClose, className = '', children }) {
  const closeRef = useRef(null)
  const windowRef = useRef(null)

  // On open: focus close button and lock background scroll.
  // On close: restore scroll and return focus to the folder that opened it.
  useEffect(() => {
    const trigger = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      if (trigger instanceof HTMLElement) trigger.focus()
    }
  }, [])

  // Escape closes; Tab stays trapped inside the dialog
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !windowRef.current) return
      const focusable = [...windowRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )].filter((el) => !el.closest('[inert]'))
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      } else if (!windowRef.current.contains(document.activeElement)) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div
      className="case-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className={`case-window ${className}`.trim()} ref={windowRef}>
        <TitleBar id={titleId} onClose={onClose} closeRef={closeRef} closeLabel="Close case study">
          {title}
        </TitleBar>
        <div className="case-body">{children}</div>
      </div>
    </div>
  )
}
