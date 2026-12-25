// Films live in src/films as <name>-<shape>.mp4, each with its cover (.webp), and are shot by films/render.mjs.
const FILES = import.meta.glob('../films/*.{mp4,webp}', { eager: true, query: '?url', import: 'default' })
const url = (name, shape, ending) => FILES[`../films/${name}-${shape}.${ending}`]
const ready = new Map()

export const coverOf = (name, shape) => url(name, shape, 'webp')

// The whole film is fetched and played from memory. An iPhone only plays a video straight from a
// server that can send it in pieces, and Cloudflare Pages cannot. They are about 1 MB each.
export function loadFilm(name, shape) {
  const key = `${name}-${shape}`
  if (!ready.has(key)) {
    const film = fetch(url(name, shape, 'mp4'))
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`${key} ${r.status}`))))
      .then((data) => URL.createObjectURL(new Blob([data], { type: 'video/mp4' })))
    film.catch(() => ready.delete(key))
    ready.set(key, film)
  }
  return ready.get(key)
}
