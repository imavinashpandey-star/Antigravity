import { Lightbulb, Target, Users, LayoutDashboard, CheckSquare } from 'lucide-react'

export default function About() {
  const steps = [
    {
      icon: <Users size={32} className="text-blue-500" />,
      title: "1. Empathize",
      desc: "We observed that college students consistently struggle to find reliable, organized, and affordable study materials before exams. Notes are often scattered across WhatsApp groups or locked behind expensive paywalls.",
      color: "bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800"
    },
    {
      icon: <Target size={32} className="text-red-500" />,
      title: "2. Define",
      desc: "The core problem: There is no central, free-to-use, community-driven platform for Indian college students to share and rate academic notes, coupled with smart tools to help them understand the content.",
      color: "bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-800"
    },
    {
      icon: <Lightbulb size={32} className="text-amber-500" />,
      title: "3. Ideate",
      desc: "Our solution is 'NoteNest' — a full-stack platform where students can upload categorized notes. To add massive value, we conceptualized 'Neha', an AI assistant integrated directly into the platform to summarize notes and answer questions.",
      color: "bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-800"
    },
    {
      icon: <LayoutDashboard size={32} className="text-primary" />,
      title: "4. Prototype",
      desc: "We built this high-fidelity React web application. We focused on a premium UI, robust filtering systems, drag-and-drop uploads, and the floating AI widget to bring the idea to life.",
      color: "bg-indigo-50 dark:bg-indigo-900/20 border-indigo-100 dark:border-indigo-800"
    },
    {
      icon: <CheckSquare size={32} className="text-success" />,
      title: "5. Test",
      desc: "The platform includes built-in community testing through the 5-star rating and comment system. The best notes naturally rise to the top, ensuring quality control by the students, for the students.",
      color: "bg-green-50 dark:bg-green-900/20 border-green-100 dark:border-green-800"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">About NoteNest</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">Built following the Design Thinking process to solve a real student problem.</p>
      </div>

      <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 dark:before:via-slate-700 before:to-transparent">
        
        {steps.map((step, idx) => (
          <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-darkbg bg-white dark:bg-darkcard text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10`}>
              <div className="scale-75">{step.icon}</div>
            </div>
            
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl border bg-white dark:bg-darkcard shadow-sm transition-transform hover:-translate-y-1">
              <div className={`p-4 rounded-xl border ${step.color}`}>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          </div>
        ))}
        
      </div>
    </div>
  )
}
