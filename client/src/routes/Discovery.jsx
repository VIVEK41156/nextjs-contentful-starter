import { motion } from 'framer-motion'

export default function Discovery() {
  return (
    <div className="container-px mx-auto py-14">
      <h1 className="text-3xl font-bold mb-6">Discovery</h1>
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800"
        >
          <div className="aspect-video">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="YouTube video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </motion.div>
        <div className="grid sm:grid-cols-2 gap-6">
          {[1,2,3,4].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              viewport={{ once: true }}
              className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 hover:shadow-md transition"
            >
              <div className="h-12 w-12 rounded bg-brand-600 mb-3"></div>
              <h3 className="font-semibold">Interactive Card {i}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">Demo content with subtle animation and hover effects.</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

