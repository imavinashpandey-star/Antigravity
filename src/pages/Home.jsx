import { Link } from 'react-router-dom'
import { ArrowRight, Search, Users, BookOpen, FileText, Star } from 'lucide-react'
import NoteCard from '../components/NoteCard'

export default function Home() {
  const featuredNotes = [
    { id: 1, title: 'Data Structures & Algorithms', subject: 'Computer Science', branch: 'CSE', semester: 3, fileType: 'PDF', uploader: 'Rahul S.', downloads: 342, rating: 4.8 },
    { id: 2, title: 'Machine Learning Basics', subject: 'Artificial Intelligence', branch: 'CSE', semester: 6, fileType: 'PPT', uploader: 'Sneha P.', downloads: 215, rating: 4.9 },
    { id: 3, title: 'Thermodynamics Laws', subject: 'Physics', branch: 'ME', semester: 2, fileType: 'PDF', uploader: 'Amit K.', downloads: 189, rating: 4.5 },
    { id: 4, title: 'Digital Electronics', subject: 'Electronics', branch: 'ECE', semester: 3, fileType: 'DOC', uploader: 'Priya M.', downloads: 412, rating: 4.7 },
  ]

  const stats = [
    { label: 'Notes Uploaded', value: '10,000+', icon: <FileText size={24} /> },
    { label: 'Active Students', value: '25,000+', icon: <Users size={24} /> },
    { label: 'Subjects Covered', value: '150+', icon: <BookOpen size={24} /> },
  ]

  const testimonials = [
    { name: 'Karan J.', college: 'IIT Bombay', text: 'NoteNest helped me ace my end-sems! The AI assistant Neha is a game changer for quick summaries.' },
    { name: 'Riya S.', college: 'NIT Trichy', text: 'Finally an affordable place to find quality notes. Uploading my own notes was super easy too.' },
    { name: 'Aditya V.', college: 'BITS Pilani', text: 'The community here is amazing. The rating system ensures we only get the best study materials.' },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[50%] rounded-full bg-primary/10 dark:bg-primary/20 blur-3xl"></div>
          <div className="absolute top-[20%] right-[-5%] w-[30%] h-[40%] rounded-full bg-accent/10 dark:bg-accent/20 blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
            Study <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">smarter.</span> <br className="hidden md:block" />
            Share freely.
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-slate-600 dark:text-slate-300 mx-auto mb-10">
            The premium platform for college students to share, discover, and collaborate on study materials. Powered by AI to help you learn faster.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/browse" className="btn-primary flex items-center gap-2 text-lg px-8 py-3 w-full sm:w-auto">
              Browse Notes <ArrowRight size={20} />
            </Link>
            <Link to="/upload" className="btn-secondary text-lg px-8 py-3 w-full sm:w-auto">
              Upload Notes
            </Link>
          </div>
          
          <div className="mt-12 max-w-xl mx-auto bg-white dark:bg-darkcard p-2 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 flex items-center">
            <Search className="text-slate-400 ml-3" size={24} />
            <input 
              type="text" 
              placeholder="Search for subjects, topics, or branches..." 
              className="w-full bg-transparent border-none focus:outline-none px-4 py-2 text-slate-900 dark:text-white"
            />
            <button className="bg-primary hover:bg-primary-light text-white px-6 py-2 rounded-xl transition-colors font-medium">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center p-4">
                <div className="bg-white/10 p-4 rounded-2xl mb-4">
                  {stat.icon}
                </div>
                <h3 className="text-4xl font-bold mb-2">{stat.value}</h3>
                <p className="text-primary-100 font-medium text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Notes */}
      <section className="py-24 bg-background dark:bg-darkbg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Featured Notes</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg">Top-rated study materials from students across India.</p>
            </div>
            <Link to="/browse" className="text-primary dark:text-primary-light font-medium hover:underline flex items-center gap-1">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredNotes.map(note => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white dark:bg-darkcard border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-16">Loved by Students</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-3xl relative border border-slate-100 dark:border-slate-700 text-left">
                <div className="flex gap-1 text-amber-500 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={18} className="fill-current" />)}
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-lg mb-8 italic">"{test.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${test.name}`} alt={test.name} className="w-12 h-12 rounded-full border-2 border-primary" />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{test.name}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{test.college}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
