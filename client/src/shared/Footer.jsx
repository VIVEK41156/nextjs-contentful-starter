export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800">
      <div className="container-px mx-auto py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-sm">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="h-6 w-6 rounded bg-brand-600"></div>
            <span className="font-semibold">ModernBiz</span>
          </div>
          <p className="text-slate-600 dark:text-slate-400">Building delightful experiences with modern web technologies.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Contact</h4>
          <ul className="space-y-1">
            <li>hello@example.com</li>
            <li>+1 (555) 123-4567</li>
            <li>123 Business Rd, Suite 100</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Links</h4>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-brand-500">Privacy</a></li>
            <li><a href="#" className="hover:text-brand-500">Terms</a></li>
            <li><a href="#" className="hover:text-brand-500">Support</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Social</h4>
          <div className="flex gap-3 text-slate-600 dark:text-slate-400">
            <a href="#" aria-label="Twitter" className="hover:text-brand-500">Twitter</a>
            <a href="#" aria-label="LinkedIn" className="hover:text-brand-500">LinkedIn</a>
            <a href="#" aria-label="GitHub" className="hover:text-brand-500">GitHub</a>
          </div>
        </div>
      </div>
      <div className="text-center py-4 text-xs text-slate-500">© {new Date().getFullYear()} ModernBiz. All rights reserved.</div>
    </footer>
  )
}

