import { useState } from 'react'
import { Link } from 'react-router'
import PageHeader from '../components/PageHeader'
import PostCard from '../components/PostCard'
import { posts } from '../data/blog'

export default function Blog() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const needle = q.trim().toLowerCase()
  const list = posts.filter((p) => (cat === 'All' || p.category === cat) && [p.title, p.excerpt, p.category, ...p.body.flat()].join(' ').toLowerCase().includes(needle))
  return (
    <>
      <PageHeader title="Blog">Practical notes on websites, AI and automation for business owners.</PageHeader>
      <div className="wrap section">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Category">
            {['All', ...new Set(posts.map((p) => p.category))].map((c) => <button type="button" key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`min-h-11 cursor-pointer border px-4 ${cat === c ? 'border-violet bg-violet font-semibold text-night' : 'border-line'}`}>{c}</button>)}
          </div>
          <input type="search" aria-label="Search articles" placeholder="Search articles" className="field md:!w-72" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        {list.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((p) => <PostCard key={p.slug} post={p} />)}</div>
          : <p className="text-mute">No articles match. Try another word, or <Link to="/contact" className="link">ask us your question</Link>.</p>}
      </div>
    </>
  )
}
