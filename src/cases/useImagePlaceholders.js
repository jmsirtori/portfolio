import { useLayoutEffect } from 'react'

// Markdown images whose file doesn't exist yet are swapped for a visible
// "Image coming" note, so drafts show what's missing instead of a broken icon.
export function useImagePlaceholders(ref) {
  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const swap = (img) => {
      if (img.closest('.case-ba')) return // React-managed, handles itself
      const note = document.createElement('span')
      note.className = 'case-img-missing'
      note.textContent = `Image coming: ${img.alt}`
      img.replaceWith(note)
    }
    root.querySelectorAll('img').forEach((img) => {
      if (img.complete && img.naturalWidth === 0) swap(img)
    })
    const onError = (e) => { if (e.target instanceof HTMLImageElement) swap(e.target) }
    root.addEventListener('error', onError, true)
    return () => root.removeEventListener('error', onError, true)
  }, [ref])
}
