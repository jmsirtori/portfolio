import { useRef } from 'react'
import source from '../../content/watch-party-case-study.md?raw'
import CaseWindow from './CaseWindow'
import { parseCaseFile } from './markdown'
import { BeforeAfter, Callout, FinePrint, Gallery, SpoilerBlur, StatRow, Video } from './blocks'
import { useImagePlaceholders } from './useImagePlaceholders'
import './watch-party.css'

const { meta, segments } = parseCaseFile(source)

function Segment({ s }) {
  switch (s.type) {
    case 'stats': return <StatRow items={s.items} />
    case 'beforeAfter': return <BeforeAfter {...s.props} />
    case 'gallery': return <Gallery {...s.props} />
    case 'video': return <Video {...s.props} />
    case 'spoiler': return <SpoilerBlur html={s.html} />
    case 'callout': return <Callout html={s.html} />
    case 'fine': return <FinePrint lines={s.lines} />
    default: return <div className="case-md" dangerouslySetInnerHTML={{ __html: s.html }} />
  }
}

export default function WatchParty({ onClose }) {
  const articleRef = useRef(null)
  useImagePlaceholders(articleRef)

  return (
    <CaseWindow
      titleId="watch-party-dialog-title"
      title={`${meta.slug.replace(/-/g, '_')}.case — Case Study`}
      onClose={onClose}
      className="wp-theme"
    >
      <article className="case-content wp" ref={articleRef}>
        {segments.map((s, i) => <Segment key={i} s={s} />)}
      </article>
    </CaseWindow>
  )
}
