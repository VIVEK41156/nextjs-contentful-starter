import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const DATA = [
  {
    quote: 'This boilerplate helped us ship in record time with confidence.',
    name: 'Alex Johnson',
    role: 'Product Lead'
  },
  {
    quote: 'Clean structure and delightful UI out of the box. Love the dark mode!',
    name: 'Priya Singh',
    role: 'Frontend Engineer'
  },
  {
    quote: 'Great foundation for teams. The API and client integration is seamless.',
    name: 'Diego Santos',
    role: 'Tech Lead'
  }
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % DATA.length), 4000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="rounded-2xl glass p-8 md:p-12">
      <h2 className="text-2xl font-bold mb-4">What people are saying</h2>
      <div className="relative h-28">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-lg text-slate-700 dark:text-slate-300"
          >
            “{DATA[index].quote}”
            <footer className="mt-3 text-sm text-slate-500 dark:text-slate-400">— {DATA[index].name}, {DATA[index].role}</footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>
      <div className="mt-4 flex gap-2">
        {DATA.map((_, i) => (
          <button key={i} className={`h-2 w-6 rounded-full ${i === index ? 'bg-brand-600' : 'bg-slate-300 dark:bg-slate-700'}`} onClick={() => setIndex(i)}></button>
        ))}
      </div>
    </div>
  )
}

