import { motion } from 'framer-motion'
import NewsletterForm from '../ui/NewsletterForm.jsx'
import Testimonials from '../ui/Testimonials.jsx'
import Features from '../ui/Features.jsx'

export default function Home() {
  return (
    <div>
      <section className="container-px mx-auto py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
              Build Your <span className="text-brand-600">Modern</span> Web Presence
            </h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              A production-ready React + Express boilerplate with animations, dark mode, and clean structure.
            </p>
            <div className="mt-8 flex gap-3">
              <a href="#features" className="inline-flex items-center rounded-md bg-brand-600 px-5 py-3 text-white shadow hover:bg-brand-500 transition">Explore Features</a>
              <a href="/blogs" className="inline-flex items-center rounded-md border border-slate-300 dark:border-slate-700 px-5 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition">Read the Blog</a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="aspect-video rounded-xl bg-gradient-to-br from-brand-500/20 to-brand-800/20 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-inner">
              <div className="h-24 w-24 rounded-full bg-brand-600 animate-pulse"></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="container-px mx-auto py-14">
        <Features />
      </section>

      <section className="container-px mx-auto py-14">
        <Testimonials />
      </section>

      <section className="container-px mx-auto py-14">
        <NewsletterForm />
      </section>
    </div>
  )
}

