// The product copy is written in capitals for labels; the pages read better in sentence case, so
// this converts it while keeping the acronyms whole.
const KEEP = new Set(['ERP', 'POS', 'VAT', 'AI', 'KDS', 'P&L', 'PDF', 'ID', 'CRM', 'UAE', '4TP', 'BYTE', 'MCP', 'IMEI', 'IMEIS', 'BOQ', 'PDC'])

export const sentenceCase = (s) =>
  s
    .split(' ')
    .map((w, i, all) => {
      const bare = w.replace(/[.,]$/, '')
      if (KEEP.has(bare)) return w
      const lower = w.toLowerCase()
      const start = i === 0 || all[i - 1].endsWith('.')
      return start ? lower.charAt(0).toUpperCase() + lower.slice(1) : lower
    })
    .join(' ')
