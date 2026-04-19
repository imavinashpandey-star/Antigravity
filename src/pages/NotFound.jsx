import { Link } from 'react-router-dom'
import { Home, Search, BookOpen } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center p-4">
      <div className="text-center max-w-lg mx-auto">
        
        <div className="relative inline-block mb-8">
          {/* Friendly 404 Illustration (using Lucide icons and CSS) */}
          <div className="w-48 h-48 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center relative mx-auto shadow-inner border border-slate-200 dark:border-slate-700">
            <BookOpen size={80} className="text-slate-300 dark:text-slate-600" />
            <div className="absolute top-4 right-4 bg-primary text-white font-bold text-xl px-3 py-1 rounded-lg shadow-lg rotate-12">
              404
            </div>
            <div className="absolute bottom-6 left-6 text-4xl">
              🤔
            </div>
          </div>
        </div>
        
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">Page not found</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
          Sorry, we couldn't find the page you're looking for. The notes might have been moved or deleted.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link to="/" className="btn-primary flex items-center justify-center gap-2 w-full sm:w-auto">
            <Home size={18} /> Back to Home
          </Link>
          <Link to="/browse" className="btn-secondary flex items-center justify-center gap-2 w-full sm:w-auto">
            <Search size={18} /> Browse Notes
          </Link>
        </div>
        
      </div>
    </div>
  )
}
