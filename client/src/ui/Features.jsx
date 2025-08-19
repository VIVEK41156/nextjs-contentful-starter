import { motion } from 'framer-motion'

const features = [
  {
    title: 'Responsive UI',
    desc: 'Tailwind CSS utilities and components make building layouts fast and consistent.'
  },
  {
    title: 'Dark Mode',
    desc: 'Built-in theme toggle and smooth transitions for delightful experiences.'
  },
  {
    title: 'Animations',
    desc: 'Framer Motion brings your UI to life with micro-interactions and page transitions.'
  },
  {
    title: 'API Ready',
    desc: 'Express + MongoDB endpoints for blogs, newsletter, and more.'
  }
]

export default function Features() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {features.map((f, idx) => (
        <motion.div
          key={f.title}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: idx * 0.05 }}
          viewport={{ once: true }}
          className="rounded-xl border border-slate-200 dark:border-slate-800 p-6 hover:shadow-md transition bg-white/60 dark:bg-slate-900/50"
        >
          <div className="h-10 w-10 rounded bg-brand-600 mb-4"></div>
          <h3 className="font-semibold text-lg">{f.title}</h3>
          <p className="text-slate-600 dark:text-slate-400 mt-1">{f.desc}</p>
        </motion.div>
      ))}
    </div>
  )
}

