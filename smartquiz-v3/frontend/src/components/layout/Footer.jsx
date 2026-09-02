import { Link } from 'react-router-dom'
import { Brain } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 [background:linear-gradient(135deg,#6366f1,#4f46e5)] rounded-lg flex items-center justify-center"><Brain className="w-4 h-4 text-white"/></div>
            <span className="font-bold gradient-text">SmartQuiz</span>
          </div>
          <div className="flex gap-6 text-sm text-slate-400">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <Link to="/eligibility-test" className="hover:text-white transition-colors">Eligibility Test</Link>
            <Link to="/register" className="hover:text-white transition-colors">Register</Link>
          </div>
          <p className="text-slate-500 text-sm">© 2024 SmartQuiz. MERN + AI</p>
        </div>
      </div>
    </footer>
  )
}
