import { Outlet } from 'react-router-dom'
import Navbar from '../shared/Navbar.jsx'
import Footer from '../shared/Footer.jsx'
import AppTransitions from '../AppTransitions.jsx'

export default function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />
      <main className="flex-1 pt-16">{/* offset for sticky navbar */}
        <AppTransitions>
          <Outlet />
        </AppTransitions>
      </main>
      <Footer />
    </div>
  )
}

