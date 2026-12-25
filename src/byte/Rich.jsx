import { Link } from 'react-router-dom'
import { PAGES, SCREENS } from '../data/packages'
import { Words } from '../ui/Money'

const KNOWN = new Set(['/', ...[...PAGES, ...SCREENS].map((p) => `/${p.slug}`)])
const MAIL = /(hello@4tp\.ae)/

// The model sometimes writes "2 457" or "2‑3" with special spaces and dashes.
const tidy = (s) => s.replace(/(\d)[\u00a0\u2009\u202f ](?=\d{3}(?!\d))/g, '$1,').replace(/\u2011/g, '-').replace(/AED[\u00a0\u202f]/g, 'AED ').replace(/(?<!AED )(?<![\d.,])(\d[\d,.]*) AED\b/g, 'AED $1').replace(/ — /g, ', ')

const plain = (text, key) => text.split(MAIL).map((t, i) => (i % 2 ? <a key={`${key}${i}`} href={`mailto:${t}`}>{t}</a> : t ? <Words key={`${key}${i}`}>{t}</Words> : null))

// **bold** and [links](/to-a-page) in one line. A link to anywhere else shows as its words.
function Line({ children, onLink }) {
  return children.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/).map((part, i) => {
    if (!(i % 2)) return plain(part.replace(/\*\*|`/g, ''), i)
    if (part.startsWith('**')) return <strong key={i}>{plain(part.slice(2, -2), i)}</strong>
    const [, words, to] = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    return KNOWN.has(to.split(/[?#]/)[0]) ? <Link key={i} to={to} onClick={onLink}>{words}</Link> : plain(words, i)
  })
}

// Byte's words: paragraphs and lists, in whichever direction their language runs.
export default function Rich({ text, onLink }) {
  const blocks = []
  for (const raw of tidy(text).split('\n')) {
    const line = raw.trim()
    if (!line) { blocks.push(null); continue }
    const item = line.match(/^(?:[-*•]|\d+[.)])\s+(.*)$/)
    const last = blocks.at(-1)
    if (item && last?.items) last.items.push(item[1])
    else if (item) blocks.push({ items: [item[1]] })
    else blocks.push({ line: line.replace(/^#+\s*/, '') })
  }
  return blocks.filter(Boolean).map((b, i) => (b.items
    ? <ul key={i} dir="auto">{b.items.map((t, n) => <li key={n} dir="auto"><Line onLink={onLink}>{t}</Line></li>)}</ul>
    : <p key={i} dir="auto"><Line onLink={onLink}>{b.line}</Line></p>))
}
