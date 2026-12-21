import { HourglassIcon } from '../components/Icons'
import source from '../../content/ignitia-case-study.md?raw'
import CaseWindow from './CaseWindow'
import { mdToHtml } from './markdown'

// The draft file starts with internal working notes and ends with an asset
// checklist; only the part between the publish markers is published.
// vite.config.js fails the build if either marker is missing.
const START = '<!-- publish:start -->'
const END = '<!-- publish:end -->'
const body = source.slice(source.indexOf(START) + START.length, source.indexOf(END))
const html = mdToHtml(body)

export default function Ignitia({ onClose }) {
  return (
    <CaseWindow
      titleId="ignitia-dialog-title"
      title="ignitia_seo_auditor.case — Case Study"
      onClose={onClose}
    >
      <p className="case-draft-banner">
        <HourglassIcon width={16} height={16} />
        Draft · final version December 5, 2026
      </p>
      <article className="case-content" dangerouslySetInnerHTML={{ __html: html }} />
    </CaseWindow>
  )
}
