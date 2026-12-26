// Writes the visitor's own price as a one-page PDF, on their device. It is a plain PDF made by hand:
// built-in Helvetica for the words, and the logo and dirham symbol as drawn shapes.
import { LOGO_DOT, LOGO_FOUR, LOGO_P_HOLE, LOGO_TP } from '../brand/logoPaths'
import { DIRHAM } from '../ui/dirham'
import { PACKAGES } from '../data/packages'
import { digits, SITE_YEAR, STARTUP_MONTHS, withVat } from '../data/prices'

const W = 595, H = 842, LEFT = 52, RIGHT = W - 52
const INK = '0.09 0.082 0.122', MUTED = '0.384 0.365 0.439', VIOLET = '0.31 0.184 0.651', LINE = '0.894 0.878 0.933', HAZE = '0.925 0.902 0.984'
const f = (v) => +v.toFixed(3)

// An SVG path as PDF drawing steps. These shapes only use M, L, C, H, V and Z.
function shape(d) {
  const out = []
  let x = 0, y = 0, sx = 0, sy = 0, cmd = ''
  const parts = d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+)(?:e-?\d+)?/g)
  let i = 0
  const next = () => Number(parts[i++])
  while (i < parts.length) {
    if (/[a-zA-Z]/.test(parts[i])) cmd = parts[i++]
    const up = cmd.toUpperCase(), rel = cmd !== up, bx = rel ? x : 0, by = rel ? y : 0
    if (up === 'Z') { out.push('h'); x = sx; y = sy } else if (up === 'H') { x = next() + bx; out.push(`${f(x)} ${f(y)} l`) } else if (up === 'V') { y = next() + by; out.push(`${f(x)} ${f(y)} l`) } else if (up === 'C') {
      const p = [next() + bx, next() + by, next() + bx, next() + by, next() + bx, next() + by]
      out.push(`${p.map(f).join(' ')} c`); x = p[4]; y = p[5]
    } else {
      x = next() + bx; y = next() + by; out.push(`${f(x)} ${f(y)} ${up === 'M' ? 'm' : 'l'}`)
      if (up === 'M') { sx = x; sy = y; cmd = rel ? 'l' : 'L' }
    }
  }
  return out.join('\n')
}

// Characters outside plain ASCII become their place in the PDF's Windows alphabet.
const EXTRA = { '’': '\\222', '‘': '\\221', '·': '\\267', '–': '\\226', '×': '\\327', '&': '&' }
const words = (s) => [...s].map((c) => ('()\\'.includes(c) ? `\\${c}` : EXTRA[c] ?? (c.charCodeAt(0) < 127 ? c : '?'))).join('')
const figureWidth = (s, size) => [...s].reduce((w, c) => w + (/\d/.test(c) ? 0.556 : 0.278), 0) * size

export function quoteFile(sum, day = new Date()) {
  const page = []
  const text = (s, x, y, size, { bold = false, color = INK } = {}) => page.push(`${color} rg BT /${bold ? 'B' : 'R'} ${size} Tf ${f(x)} ${f(y)} Td (${words(s)}) Tj ET`)
  const amount = (v, y, size, o = {}) => {
    const s = digits(v), h = size * 0.72, w = figureWidth(s, size), x = (o.right ?? RIGHT) - w, k = h / 870
    text(s, x, y, size, o)
    page.push(`q ${o.color ?? INK} rg ${f(k)} 0 0 ${f(-k)} ${f(x - size * 0.18 - 1000 * k)} ${f(y + h)} cm /S Do Q`)
  }
  const rule = (y) => page.push(`${LINE} RG 0.8 w ${LEFT} ${f(y)} m ${RIGHT} ${f(y)} l S`)

  // The band with the logo
  page.push(`${VIOLET} rg 0 ${H - 104} ${W} 104 re f`)
  page.push(`q 0.105 0 0 -0.105 ${f(LEFT - 232 * 0.105)} ${f(H - 32 + 374 * 0.105)} cm 1 1 1 rg\n${shape(LOGO_FOUR)}\nf\n${shape(`${LOGO_TP} ${LOGO_P_HOLE}`)}\nf*\n1 0.459 0.122 rg\n${shape(LOGO_DOT)}\nf Q`)
  text('4 The People, Dubai', RIGHT - 109, H - 48, 11, { color: '1 1 1' })
  text('hello@4tp.ae', RIGHT - 109, H - 64, 11, { color: '1 1 1' })

  let y = H - 152
  text('Your 4TP price', LEFT, y, 26, { bold: true })
  y -= 20
  text(`${sum.name ?? 'Website and marketing'}${sum.users ? `, ${sum.users} ${sum.users === 1 ? 'user' : 'users'}` : ''}${sum.bundle ? `, ${sum.bundle} plan` : ''} · ${day.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`, LEFT, y, 11, { color: MUTED })
  y -= 34

  const row = (name, v, o = {}) => { text(name, LEFT, y, 11.5, o); amount(v, y, 11.5, o); y -= 10; rule(y); y -= 17 }
  if (sum.month.length) {
    text('Every month', LEFT, y, 13, { bold: true, color: VIOLET }); y -= 22
    sum.month.forEach((l) => row(l.name, l.amount))
    row('A month', sum.monthly, { bold: true })
    y -= 10
  }
  if (sum.yearly) { text('Every year', LEFT, y, 13, { bold: true, color: VIOLET }); y -= 22; row('Cloud service for the company', sum.yearly); y -= 10 }
  if (sum.once) { text('Once', LEFT, y, 13, { bold: true, color: VIOLET }); y -= 22; row(`Website: ${sum.site.copy}`, sum.once); y -= 10 }

  // What to pay first
  const low = sum.monthly ? 85 : 66
  page.push(`${HAZE} rg ${LEFT - 14} ${f(y + 18 - low)} ${RIGHT - LEFT + 28} ${low} re f`)
  text('First payment', LEFT, y - 4, 14, { bold: true }); amount(sum.first, y - 5, 18, { bold: true })
  text('First payment with 5% VAT', LEFT, y - 32, 11); amount(withVat(sum.first), y - 32, 11)
  if (sum.monthly) { text('Then every month with 5% VAT', LEFT, y - 51, 11); amount(withVat(sum.monthly), y - 51, 11) }
  y -= low + 18

  const pkg = PACKAGES.find((p) => p.name === sum.name)
  if (pkg) {
    text(`What is in ${pkg.name}`, LEFT, y, 13, { bold: true, color: VIOLET }); y -= 19
    const third = Math.ceil(pkg.modules.length / 3)
    pkg.modules.forEach((m, i) => text(m.name, LEFT + Math.floor(i / third) * 168, y - (i % third) * 15, 10.5))
    y -= third * 15 + 12
  }
  const notes = ['Prices are in UAE dirhams and before 5% VAT unless the line says so. This is an estimate, and your quote confirms it.']
  if (sum.year) notes.push(`Pay for the software by the year and it is ${digits(sum.year)} dirhams, which saves ${digits(sum.saves)}.`)
  if (sum.month.some((l) => l.part === 'einvoice')) notes.push('E-invoicing is opening soon and is sent through an accredited service provider.')
  if (sum.once) notes.push(`The website price has the domain, hosting and email for the first year. After that they are ${SITE_YEAR} dirhams a year.`)
  if (sum.bundle) notes.push(`${sum.bundle} runs for at least ${STARTUP_MONTHS} months.`)
  notes.forEach((n, i) => text(n, LEFT, Math.min(y, 40 + notes.length * 13) - i * 13, 8.8, { color: MUTED }))

  const sign = `${shape(DIRHAM)}\nf`
  const body = page.join('\n')
  const parts = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Contents 4 0 R /Resources << /Font << /R 5 0 R /B 6 0 R >> /XObject << /S 7 0 R >> >> >>`,
    `<< /Length ${body.length} >>\nstream\n${body}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    `<< /Type /XObject /Subtype /Form /BBox [0 0 1000 870] /Length ${sign.length} >>\nstream\n${sign}\nendstream`,
    '<< /Title (Your 4TP price) /Author (4 The People) >>',
  ]
  let file = '%PDF-1.4\n'
  const at = parts.map((p, i) => { const start = file.length; file += `${i + 1} 0 obj\n${p}\nendobj\n`; return start })
  const table = file.length
  file += `xref\n0 ${parts.length + 1}\n0000000000 65535 f \n${at.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${parts.length + 1} /Root 1 0 R /Info 8 0 R >>\nstartxref\n${table}\n%%EOF\n`
  return new Blob([file], { type: 'application/pdf' })
}

export function downloadQuote(sum) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(quoteFile(sum))
  link.download = 'My 4TP price.pdf'
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(link.href), 60000)
}
