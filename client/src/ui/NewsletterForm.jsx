import { useState } from 'react'
import axios from 'axios'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(null)

  async function onSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await axios.post('/api/newsletter', { email })
      setStatus(res.data.message || 'Subscribed!')
      setEmail('')
    } catch (err) {
      const msg = err?.response?.data?.error || 'Something went wrong'
      setStatus(msg)
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-8">
      <h2 className="text-xl font-semibold mb-2">Stay in the loop</h2>
      <p className="text-slate-600 dark:text-slate-400 mb-4">Subscribe to our newsletter for updates.</p>
      <form onSubmit={onSubmit} className="max-w-md flex gap-3">
        <input
          type="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 rounded-md border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
        />
        <button type="submit" className="inline-flex items-center rounded-md bg-brand-600 px-5 py-2.5 text-white hover:bg-brand-500 transition">
          {status === 'loading' ? 'Submitting...' : 'Subscribe'}
        </button>
      </form>
      {status && status !== 'loading' && (
        <div className="mt-3 text-sm text-slate-600 dark:text-slate-400">{status}</div>
      )}
    </div>
  )
}

