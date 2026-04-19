import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Download, Share2, Star, Clock, User, Flag, MessageSquare } from 'lucide-react'

export default function NoteDetail() {
  const { id } = useParams();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  
  // Mock data for the note
  const note = {
    id,
    title: 'Data Structures & Algorithms - Complete Notes',
    subject: 'Computer Science',
    branch: 'CSE',
    semester: 3,
    description: 'Comprehensive handwritten notes covering Arrays, Linked Lists, Stacks, Queues, Trees, Graphs, and basic algorithms like sorting and searching. Time complexities are clearly marked.',
    fileType: 'PDF',
    uploader: 'Rahul S.',
    downloads: 342,
    avgRating: 4.8,
    date: 'Oct 15, 2023',
    pages: 45,
    size: '8.4 MB'
  };

  const mockComments = [
    { id: 1, user: 'Sneha P.', text: 'These notes saved my life before the mid-terms! Very well structured.', rating: 5, date: '2 days ago' },
    { id: 2, user: 'Karan J.', text: 'Good coverage of graphs, but I wish dynamic programming was included.', rating: 4, date: '1 week ago' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      {/* Breadcrumb */}
      <nav className="text-sm text-slate-500 mb-6 flex items-center gap-2">
        <Link to="/browse" className="hover:text-primary transition-colors">Browse</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-slate-300 font-medium truncate">{note.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Preview */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden shadow-inner border border-slate-200 dark:border-slate-700 aspect-[4/3] relative flex items-center justify-center">
            {/* Mocking a PDF iframe embed */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-800 text-white">
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded mb-4">PDF Preview</span>
              <p className="text-slate-300">File Preview Component (Mock)</p>
              <button className="mt-4 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg backdrop-blur-sm transition-colors border border-white/20">
                View Full Screen
              </button>
            </div>
          </div>

          {/* Description & Comments */}
          <div className="bg-white dark:bg-darkcard rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Description</h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-8">
              {note.description}
            </p>

            <div className="border-t border-slate-200 dark:border-slate-700 pt-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <MessageSquare size={20} /> Comments ({mockComments.length})
                </h2>
              </div>

              {/* Add Comment */}
              <div className="flex gap-4 mb-8">
                <img src={`https://api.dicebear.com/7.x/initials/svg?seed=CurrentUser`} className="w-10 h-10 rounded-full flex-shrink-0" alt="avatar" />
                <div className="flex-1">
                  <div className="flex items-center gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button 
                        key={star} 
                        onClick={() => setRating(star)}
                        className={`${rating >= star ? 'text-amber-500' : 'text-slate-300 dark:text-slate-600'} hover:scale-110 transition-transform`}
                      >
                        <Star size={20} className={rating >= star ? 'fill-current' : ''} />
                      </button>
                    ))}
                  </div>
                  <textarea 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="input-field w-full resize-none" 
                    rows="2" 
                    placeholder="Add a public review..."
                  ></textarea>
                  <div className="mt-2 flex justify-end">
                    <button className="btn-primary py-1.5 px-4 text-sm" disabled={!comment.trim() && rating === 0}>Post Review</button>
                  </div>
                </div>
              </div>

              {/* Comment List */}
              <div className="space-y-6">
                {mockComments.map(c => (
                  <div key={c.id} className="flex gap-4">
                    <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${c.user}`} className="w-10 h-10 rounded-full flex-shrink-0" alt="avatar" />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-slate-900 dark:text-white text-sm">{c.user}</span>
                        <span className="text-xs text-slate-500">{c.date}</span>
                      </div>
                      <div className="flex text-amber-500 mb-2">
                        {[...Array(5)].map((_, i) => <Star key={i} size={12} className={i < c.rating ? 'fill-current' : 'text-slate-300'} />)}
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 text-sm">{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Details */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-darkcard rounded-2xl p-6 border border-slate-200 dark:border-slate-700 sticky top-24">
            <div className="text-sm font-medium text-primary dark:text-primary-light mb-2">{note.subject}</div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight mb-4">{note.title}</h1>
            
            <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400 mb-6 pb-6 border-b border-slate-200 dark:border-slate-700">
              <span className="flex items-center gap-1.5"><User size={16} /> {note.uploader}</span>
              <span className="flex items-center gap-1.5"><Clock size={16} /> {note.date}</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Rating</div>
                <div className="font-semibold flex items-center gap-1 text-slate-900 dark:text-white">
                  <Star size={16} className="text-amber-500 fill-current" /> {note.avgRating}
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Downloads</div>
                <div className="font-semibold text-slate-900 dark:text-white">{note.downloads}</div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Format</div>
                <div className="font-semibold text-slate-900 dark:text-white">{note.fileType}</div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Size</div>
                <div className="font-semibold text-slate-900 dark:text-white">{note.size}</div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-base">
                <Download size={20} /> Download Notes
              </button>
              <button className="btn-secondary w-full flex items-center justify-center gap-2">
                <Share2 size={18} /> Share Link
              </button>
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700 text-center">
              <button className="text-xs flex items-center justify-center gap-1 text-slate-400 hover:text-red-500 transition-colors mx-auto">
                <Flag size={12} /> Report this material
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
