import { Link } from 'react-router-dom'
import { FileText, Download, Star, Clock } from 'lucide-react'

export default function NoteCard({ note }) {
  // Destructure with default fallbacks for mockup data
  const { 
    id = 1,
    title = 'Data Structures & Algorithms',
    subject = 'Computer Science',
    branch = 'CSE',
    semester = 3,
    fileType = 'PDF',
    uploader = 'Rahul S.',
    downloads = 128,
    rating = 4.8,
    date = '2 days ago',
    thumbnail = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
  } = note || {};

  return (
    <Link to={`/note/${id}`} className="block group">
      <div className="card h-full flex flex-col">
        {/* Thumbnail area */}
        <div className="relative h-40 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          {thumbnail ? (
            <img 
              src={thumbnail} 
              alt={title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-300">
              <FileText size={48} />
            </div>
          )}
          
          <div className="absolute top-3 right-3">
            <span className={`text-xs font-bold px-2 py-1 rounded-md shadow-sm ${
              fileType === 'PDF' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
              fileType === 'PPT' || fileType === 'PPTX' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
              'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
            }`}>
              {fileType}
            </span>
          </div>
          
          <div className="absolute bottom-3 left-3 flex gap-2">
            <span className="text-xs font-medium px-2 py-1 rounded-md bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 backdrop-blur-sm shadow-sm">
              Sem {semester}
            </span>
            <span className="text-xs font-medium px-2 py-1 rounded-md bg-primary/90 text-white backdrop-blur-sm shadow-sm">
              {branch}
            </span>
          </div>
        </div>
        
        {/* Content area */}
        <div className="p-4 flex-grow flex flex-col">
          <div className="text-xs text-accent dark:text-accent-light font-medium mb-1">{subject}</div>
          <h3 className="font-semibold text-slate-900 dark:text-white text-lg leading-tight mb-2 group-hover:text-primary dark:group-hover:text-primary-light transition-colors line-clamp-2">
            {title}
          </h3>
          
          <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800/50 flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5"><img src={`https://api.dicebear.com/7.x/initials/svg?seed=${uploader}`} className="w-5 h-5 rounded-full" alt="avatar" /> {uploader}</span>
              <span className="flex items-center gap-1"><Clock size={12} /> {date}</span>
            </div>
            
            <div className="flex justify-between items-center text-sm font-medium mt-1">
              <div className="flex items-center text-amber-500 gap-1">
                <Star size={14} className="fill-current" />
                <span>{rating}</span>
              </div>
              <div className="flex items-center text-slate-600 dark:text-slate-300 gap-1">
                <Download size={14} />
                <span>{downloads}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
