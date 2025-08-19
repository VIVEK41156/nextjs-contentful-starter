import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

export default function BlogDetail() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        const res = await axios.get(`/api/blogs/${slug}`)
        setPost(res.data)
      } catch (e) {
        setError('Failed to load')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [slug])

  if (loading) return <div className="container-px mx-auto py-14">Loading...</div>
  if (error) return <div className="container-px mx-auto py-14">{error}</div>
  if (!post) return <div className="container-px mx-auto py-14">Not found</div>

  return (
    <article className="container-px mx-auto py-14 prose dark:prose-invert max-w-none">
      <h1>{post.title}</h1>
      <p className="lead">{post.excerpt}</p>
      <p><em>{post.author} • {new Date(post.publishedAt).toLocaleDateString()}</em></p>
      <hr />
      <p>{post.content}</p>
    </article>
  )
}

