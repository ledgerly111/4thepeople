// Pictures live in src/art and are matched by name: src/art/retail.webp is PICTURES.retail.
const FILES = import.meta.glob('../art/*.{webp,png,jpg,avif}', { eager: true, query: '?url', import: 'default' })
export const PICTURES = Object.fromEntries(Object.entries(FILES).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]))

// Fetches pictures a visitor is likely to open next, once the page has settled. Skipped for people
// who asked their phone to save data.
export function fetchLater(names) {
  if (navigator.connection?.saveData) return () => {}
  const timer = setTimeout(() => names.forEach((n) => { if (PICTURES[n]) new Image().src = PICTURES[n] }), 2500)
  return () => clearTimeout(timer)
}
