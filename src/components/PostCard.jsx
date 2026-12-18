import { Link } from 'react-router'
import { formatDate, readingTime } from '../data/blog'
import { tiltHandlers } from '../lib/motion'

export default function PostCard({ post }) {
  return (
    <article className="tilt panel relative h-full" {...tiltHandlers}>
      <Link to={`/blog/${post.slug}`} className="block h-full">
        <img src={post.image} alt={`Illustration for ${post.title}`} width="800" height="450" loading="lazy" className="w-full" />
        <div className="p-5">
          <p className="text-sm text-mute">{post.category}. <time dateTime={post.date}>{formatDate(post.date)}</time>. {readingTime(post)} min read</p>
          <h2 className="mt-2 !text-2xl">{post.title}</h2><p className="mt-2 text-mute">{post.excerpt}</p>
        </div>
      </Link>
    </article>
  )
}
