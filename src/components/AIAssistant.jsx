import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Sparkles, Loader2 } from 'lucide-react'

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi there! 👋 I am Neha, your AI study assistant. How can I help you with your notes today?' }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen) {
      scrollToBottom()
    }
  }, [messages, isOpen])

  const handleSend = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMsg = input
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setIsLoading(true)

    // Mock Anthropic Claude API call
    setTimeout(() => {
      let response = "I'm currently running in mock mode. Once connected to the real Anthropic API, I can summarize notes, provide study tips, and answer academic questions!"
      
      if (userMsg.toLowerCase().includes('summarize')) {
        response = "Here's a brief summary: The document covers fundamental Data Structures including Arrays, Linked Lists, Stacks, Queues, and Trees. It emphasizes time complexity analysis using Big O notation."
      } else if (userMsg.toLowerCase().includes('tip') || userMsg.toLowerCase().includes('exam')) {
        response = "For your upcoming exams, focus on solving past year papers and practicing space-time complexity analysis. The Pomodoro technique (25 min study, 5 min break) works wonders!"
      }
      
      setMessages(prev => [...prev, { role: 'assistant', content: response }])
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'} transition-all duration-300 bg-primary hover:bg-primary-light text-white rounded-full p-4 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-primary/30 flex items-center justify-center`}
        aria-label="Open AI Assistant"
      >
        <Sparkles className="absolute -top-1 -right-1 text-yellow-300 w-4 h-4" />
        <MessageCircle size={28} />
      </button>

      {/* Chat Panel */}
      <div 
        className={`${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-8 pointer-events-none'} transition-all duration-300 origin-bottom-right absolute bottom-0 right-0 w-[350px] sm:w-[400px] h-[550px] max-h-[80vh] bg-white dark:bg-darkcard rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200 dark:border-slate-700`}
      >
        {/* Header */}
        <div className="bg-primary p-4 text-white flex justify-between items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
          
          <div className="flex items-center gap-3 relative z-10">
            <div className="relative">
              <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Neha&backgroundColor=b6e3f4" alt="Neha Avatar" className="w-10 h-10 rounded-full bg-white p-0.5" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h3 className="font-bold text-sm leading-tight">Neha <span className="text-xs font-normal opacity-80 border border-white/30 rounded px-1 ml-1 bg-white/10">AI</span></h3>
              <p className="text-xs text-primary-100 opacity-90">Study Assistant</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1.5 hover:bg-white/20 rounded-lg transition-colors relative z-10"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-900/50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl p-3 text-sm shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-primary text-white rounded-tr-sm' 
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-700 rounded-tl-sm'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl rounded-tl-sm p-4 shadow-sm flex items-center gap-2 text-slate-500">
                <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-primary/80 rounded-full animate-bounce"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 bg-white dark:bg-darkcard border-t border-slate-200 dark:border-slate-700">
          <form onSubmit={handleSend} className="flex items-end gap-2 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
              placeholder="Ask about a topic..."
              className="w-full bg-slate-100 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 rounded-xl px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none max-h-32 min-h-[44px]"
              rows={1}
            />
            <button 
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-2 bottom-2 p-1.5 bg-primary text-white rounded-lg disabled:opacity-50 disabled:bg-slate-400 transition-colors"
            >
              <Send size={16} />
            </button>
          </form>
          <div className="text-[10px] text-center text-slate-400 mt-2">
            Powered by Claude 3.5 Sonnet
          </div>
        </div>
      </div>
    </div>
  )
}
