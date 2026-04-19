import { Link } from 'react-router-dom'
import { BookOpen, Github, Twitter, Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-darkcard border-t border-slate-200 dark:border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-primary text-white p-1.5 rounded-lg">
                <BookOpen size={20} />
              </div>
              <span className="font-bold text-xl tracking-tight text-primary dark:text-primary-light">NoteNest</span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-sm">
              An affordable college notes & study material sharing platform. Study smarter and share freely with peers across India.
            </p>
            <div className="flex gap-4 text-slate-400 hover:text-primary transition-colors">
              <a href="#" className="hover:text-primary dark:hover:text-primary-light"><Twitter size={20} /></a>
              <a href="#" className="hover:text-primary dark:hover:text-primary-light"><Github size={20} /></a>
              <a href="#" className="hover:text-primary dark:hover:text-primary-light"><Instagram size={20} /></a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/browse" className="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary-light transition-colors">Browse Notes</Link></li>
              <li><Link to="/upload" className="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary-light transition-colors">Upload Notes</Link></li>
              <li><Link to="/about" className="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary-light transition-colors">About Project</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary-light transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary-light transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary-light transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-200 dark:border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 dark:text-slate-400">
          <p>&copy; {new Date().getFullYear()} NoteNest. All rights reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-1">
            Built with <span className="text-accent">&hearts;</span> for students
          </p>
        </div>
      </div>
    </footer>
  )
}
