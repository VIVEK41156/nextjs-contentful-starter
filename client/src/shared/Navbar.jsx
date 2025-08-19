import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setOpen(false)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  const navItemClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'text-brand-500' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}`

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-white/70 dark:bg-slate-900/50 backdrop-blur shadow-sm">
      <div className="container-px mx-auto">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded bg-brand-600"></div>
            <span className="font-bold tracking-tight">ModernBiz</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/" className={navItemClass} end>HOME</NavLink>
            <NavLink to="/about" className={navItemClass}>ABOUT US</NavLink>
            <NavLink to="/blogs" className={navItemClass}>BLOGS</NavLink>
            <NavLink to="/discovery" className={navItemClass}>DISCOVERY</NavLink>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button aria-label="Menu" className="md:hidden group relative w-10 h-10" onClick={() => setOpen(v => !v)}>
              <span className={`absolute left-1/2 top-1/2 h-0.5 w-6 -translate-x-1/2 -translate-y-2 bg-current transition-all ${open ? 'rotate-45 translate-y-0' : ''}`}></span>
              <span className={`absolute left-1/2 top-1/2 h-0.5 w-6 -translate-x-1/2 bg-current transition-all ${open ? 'opacity-0' : ''}`}></span>
              <span className={`absolute left-1/2 top-1/2 h-0.5 w-6 -translate-x-1/2 translate-y-2 bg-current transition-all ${open ? '-rotate-45 translate-y-0' : ''}`}></span>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800">
          <div className="container-px py-2 flex flex-col gap-1">
            <NavLink to="/" onClick={() => setOpen(false)} className={navItemClass} end>HOME</NavLink>
            <NavLink to="/about" onClick={() => setOpen(false)} className={navItemClass}>ABOUT US</NavLink>
            <NavLink to="/blogs" onClick={() => setOpen(false)} className={navItemClass}>BLOGS</NavLink>
            <NavLink to="/discovery" onClick={() => setOpen(false)} className={navItemClass}>DISCOVERY</NavLink>
          </div>
        </div>
      )}
    </header>
  )
}

