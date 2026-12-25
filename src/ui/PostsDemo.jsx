import Art from './Art'
import Icon from './Icon'
import { useInView } from '../lib/hooks'

// One month of marketing: eight posts and two short videos, dealt out and liked one after another.
const POSTS = [['restaurant', 'orange'], ['retail', 'mint'], ['typing-center-erp', 'lilac', true], ['van-sales', 'sky'], ['crm', 'yellow'], ['mobile-shops', 'cyan'], ['books', 'peach'], ['construction', 'sky', true], ['support', 'orange'], ['warehouse', 'mint']]

export default function PostsDemo() {
  const [ref, seen] = useInView({ once: true, threshold: 0.3 })
  return (
    <div ref={ref} className={`posts ${seen ? 'is-on' : ''}`} role="img" aria-label="A month of marketing: eight posts and two short videos">
      {POSTS.map(([art, tone, video], i) => (
        <div key={art} className={`post is-${tone}`} style={{ '--i': i }}><Art name={art} icon="image" />{video ? <b><Icon name="play" size={11} /></b> : null}<i><Icon name="heart" size={12} /></i></div>
      ))}
    </div>
  )
}
