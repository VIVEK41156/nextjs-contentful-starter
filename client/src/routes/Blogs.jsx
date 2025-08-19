import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

export default function Blogs() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        const res = await axios.get('/api/blogs')
        setPosts(res.data)
      } catch (e) {
        setError('Failed to load')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <div className="container-px mx-auto py-14">Loading...</div>
  if (error) return <div className="container-px mx-auto py-14">{error}</div>

  return (
    <div className="container-px mx-auto py-14">
      <h1 className="text-3xl font-bold mb-6">Blogs</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map(post => (
          <Link key={post.slug} to={`/blogs/${post.slug}`} className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden group">
            <div className="aspect-video bg-slate-200 dark:bg-slate-800"></div>
            <div className="p-5">
              <h3 className="font-semibold group-hover:text-brand-600 transition">{post.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">{post.excerpt}</p>
              <div className="text-xs text-slate-500 mt-3">{post.author} • {new Date(post.publishedAt).toLocaleDateString()}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

