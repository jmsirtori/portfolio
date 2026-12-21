import { marked } from 'marked'

// Case study files are our own trusted content, so rendering them as HTML is safe.
export function mdToHtml(md, { inline = false } = {}) {
  const html = inline ? marked.parseInline(md) : marked.parse(md, { breaks: true })
  return html
    // Wide tables scroll sideways on small screens; tabindex lets keyboard users scroll them.
    .replace(/<table>/g, '<div class="case-table" role="region" aria-label="Table" tabindex="0"><table>')
    .replace(/<\/table>/g, '</table></div>')
    // Unfinished parts of a draft show as visible placeholders.
    .replace(/<p>\[FILL:([\s\S]*?)\]<\/p>/g, '<p class="case-placeholder">To come:$1</p>')
    // External links open in a new tab.
    .replace(/<a href="http/g, '<a target="_blank" rel="noopener noreferrer" href="http')
}

// Components a case file can use between markdown blocks:
//   <Stat value="" label="" />                 (consecutive Stats form one row)
//   <BeforeAfter before="" after="" alt="" />
//   <Gallery strip="" images="a,b,c" captions="A|B|C" alt="" />
//                                               (strip on desktop, swipeable images on mobile)
//   <Video src="" poster="" alt="" />           (muted loop, pausable)
//   <SpoilerBlur>markdown</SpoilerBlur>
//   <Callout>inline markdown</Callout>
//   <small>one line per paragraph</small>      (footer fine print)
const BLOCK = /<(Stat|BeforeAfter|Gallery|Video)\b([^>]*?)\/>|<(SpoilerBlur|Callout|small)>([\s\S]*?)<\/\3>/g
const ATTR = /(\w+)="([^"]*)"/g

// Splits a case file into frontmatter (meta) and an ordered list of segments.
// HTML comments are build notes and never reach the page.
export function parseCaseFile(raw) {
  const text = raw.replace(/\r\n/g, '\n')
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/)
  const meta = {}
  for (const line of fm ? fm[1].split('\n') : []) {
    const m = line.match(/^(\w+):\s*(.*)$/)
    if (!m) continue
    try { meta[m[1]] = JSON.parse(m[2]) } catch { meta[m[1]] = m[2] }
  }

  const body = text.slice(fm ? fm[0].length : 0).replace(/<!--[\s\S]*?-->/g, '')
  const segments = []
  let last = 0
  for (const m of body.matchAll(BLOCK)) {
    const between = body.slice(last, m.index)
    last = m.index + m[0].length
    if (between.trim()) segments.push({ type: 'md', html: mdToHtml(between) })

    const [, selfClosing, attrs, wrapper, inner] = m
    if (selfClosing) {
      const props = Object.fromEntries([...attrs.matchAll(ATTR)].map(([, k, v]) => [k, v]))
      const prev = segments.at(-1)
      if (selfClosing === 'BeforeAfter') segments.push({ type: 'beforeAfter', props })
      else if (selfClosing === 'Gallery') segments.push({ type: 'gallery', props })
      else if (selfClosing === 'Video') segments.push({ type: 'video', props })
      else if (prev?.type === 'stats' && !between.trim()) prev.items.push(props)
      else segments.push({ type: 'stats', items: [props] })
    } else if (wrapper === 'small') {
      segments.push({ type: 'fine', lines: inner.split('\n').map((s) => s.trim()).filter(Boolean) })
    } else if (wrapper === 'Callout') {
      segments.push({ type: 'callout', html: mdToHtml(inner.trim(), { inline: true }) })
    } else {
      segments.push({ type: 'spoiler', html: mdToHtml(inner.trim()) })
    }
  }
  const rest = body.slice(last)
  if (rest.trim()) segments.push({ type: 'md', html: mdToHtml(rest) })

  if (import.meta.env?.DEV) {
    for (const s of segments) {
      const unknown = s.type === 'md' && s.html.match(/<[A-Z]\w*/)
      if (unknown) console.warn(`Case file uses an unknown component: ${unknown[0]}>`)
    }
  }
  return { meta, segments }
}
