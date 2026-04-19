import { useState } from 'react'
import { Search, Filter, SlidersHorizontal, ChevronDown } from 'lucide-react'
import NoteCard from '../components/NoteCard'

export default function Browse() {
  const [showFilters, setShowFilters] = useState(false);

  // Mock data for filters
  const branches = ['CSE', 'ECE', 'ME', 'EE', 'CE', 'IT'];
  const semesters = [1, 2, 3, 4, 5, 6, 7, 8];
  const fileTypes = ['PDF', 'PPT', 'DOC'];

  // Mock data for notes (duplicate to fill grid)
  const allNotes = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    title: `Study Material ${i + 1}: Core Concepts`,
    subject: ['Computer Science', 'Physics', 'Mathematics', 'Electronics'][i % 4],
    branch: branches[i % branches.length],
    semester: (i % 8) + 1,
    fileType: fileTypes[i % 3],
    uploader: `User ${i + 1}`,
    downloads: Math.floor(Math.random() * 500),
    rating: (Math.random() * (5 - 3.5) + 3.5).toFixed(1),
    date: `${(i % 5) + 1} days ago`,
    thumbnail: `https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80`
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Mobile Filter Toggle */}
        <div className="md:hidden flex gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search notes..." 
              className="input-field pl-10"
            />
          </div>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="btn-secondary flex items-center justify-center"
          >
            <Filter size={20} />
          </button>
        </div>

        {/* Sidebar Filters */}
        <aside className={`w-full md:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden md:block'}`}>
          <div className="sticky top-24 space-y-8 bg-white dark:bg-darkcard p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-4">
              <SlidersHorizontal size={20} />
              Filters
            </div>
            
            {/* Branch Filter */}
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Branch</h3>
              <div className="space-y-2">
                {branches.map(branch => (
                  <label key={branch} className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary accent-primary" />
                    <span className="text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">{branch}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Semester Filter */}
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Semester</h3>
              <div className="grid grid-cols-4 gap-2">
                {semesters.map(sem => (
                  <button key={sem} className="py-1 px-2 border border-slate-200 dark:border-slate-700 rounded-md text-sm text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white hover:border-primary transition-colors focus:bg-primary focus:text-white">
                    {sem}
                  </button>
                ))}
              </div>
            </div>

            {/* File Type Filter */}
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">File Type</h3>
              <div className="space-y-2">
                {fileTypes.map(type => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary accent-primary" />
                    <span className="text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">{type}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <button className="w-full btn-primary mt-4">Apply Filters</button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1">
          {/* Desktop Search Bar */}
          <div className="hidden md:flex gap-4 mb-8">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Search for subjects, topics, or branches..." 
                className="w-full pl-12 pr-4 py-3 bg-white dark:bg-darkcard border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white text-lg transition-shadow"
              />
            </div>
            <div className="relative">
              <select className="appearance-none bg-white dark:bg-darkcard border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 pr-10 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white font-medium cursor-pointer h-full">
                <option>Sort by: Popular</option>
                <option>Sort by: Newest</option>
                <option>Sort by: Rating</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={16} />
            </div>
          </div>

          {/* Results Info */}
          <div className="mb-6 flex justify-between items-center text-slate-500 dark:text-slate-400">
            <p>Showing <span className="font-semibold text-slate-900 dark:text-white">{allNotes.length}</span> notes</p>
          </div>

          {/* Notes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allNotes.map(note => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
          
          {/* Pagination */}
          <div className="mt-12 flex justify-center">
            <nav className="flex items-center gap-2">
              <button className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50">Previous</button>
              <button className="w-10 h-10 rounded-lg bg-primary text-white font-medium">1</button>
              <button className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium">2</button>
              <button className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium">3</button>
              <span className="text-slate-500">...</span>
              <button className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800">Next</button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  )
}
