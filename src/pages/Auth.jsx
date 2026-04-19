import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Mail, Lock, User, GraduationCap } from 'lucide-react'

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
      
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[50%] rounded-full bg-primary/10 dark:bg-primary/20 blur-3xl"></div>
        <div className="absolute top-[20%] left-[-5%] w-[30%] h-[40%] rounded-full bg-accent/10 dark:bg-accent/20 blur-3xl"></div>
      </div>

      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-darkcard rounded-3xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          
          <div className="p-8 text-center bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <div className="bg-primary text-white p-1.5 rounded-lg">
                <BookOpen size={20} />
              </div>
              <span className="font-bold text-xl tracking-tight text-primary dark:text-primary-light">NoteNest</span>
            </Link>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              {isLogin ? 'Welcome back!' : 'Create an account'}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              {isLogin ? 'Enter your details to access your notes.' : 'Join the fastest growing student community.'}
            </p>
          </div>

          <div className="p-8">
            <form className="space-y-4">
              
              {!isLogin && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input type="text" className="input-field pl-10" placeholder="Rahul Sharma" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">College Name</label>
                    <div className="relative">
                      <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input type="text" className="input-field pl-10" placeholder="e.g. IIT Delhi" />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input type="email" className="input-field pl-10" placeholder="student@college.edu" />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
                  {isLogin && <a href="#" className="text-xs text-primary hover:text-primary-light font-medium">Forgot password?</a>}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input type="password" className="input-field pl-10" placeholder="••••••••" />
                </div>
              </div>

              <button className="btn-primary w-full py-2.5 mt-6 font-semibold">
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={() => setIsLogin(!isLogin)} 
                className="text-primary dark:text-primary-light font-semibold hover:underline focus:outline-none"
              >
                {isLogin ? 'Sign up' : 'Log in'}
              </button>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  )
}
