import { Link, useParams } from 'react-router'
import PostCard from '../components/PostCard'
import { formatDate, posts, readingTime } from '../data/blog'
import NotFound from './NotFound'

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)
  if (!post) return <NotFound />
  const related = posts.filter((p) => p !== post).sort((a, b) => (b.category === post.category) - (a.category === post.category)).slice(0, 2)
  return (
    <div className="wrap pt-32 pb-24">
      <article className="mx-auto max-w-3xl">
        <Link to="/blog" className="link">Back to the blog</Link>
        <h1 className="mt-5 !text-[clamp(2.6rem,6vw,4.8rem)]">{post.title}</h1>
        <p className="mt-4 text-mute">{post.category}. <time dateTime={post.date}>{formatDate(post.date)}</time>. {readingTime(post)} min read. By Veyronix AI</p>
        <img src={post.image} alt={`Illustration for ${post.title}`} width="800" height="450" className="mt-8 w-full border border-line" />
        {post.body.map(([h, ...ps]) => <section key={h} className="mt-10"><h2 className="!text-3xl">{h}</h2>{ps.map((p) => <p key={p} className="mt-3 text-lg">{p}</p>)}</section>)}
      </article>
      <h2 className="mt-20 mb-6 !text-3xl">Related articles</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
    </div>
  )
}
