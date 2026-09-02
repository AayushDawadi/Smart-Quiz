import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'
export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center px-4 transition-colors">
      <div className="text-center anim-up">
        <div className="text-9xl font-extrabold gradient-text mb-4">404</div>
        <div className="text-6xl mb-6">🔍</div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Page Not Found</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8">The page you're looking for doesn't exist.</p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => window.history.back()} className="btn-secondary flex items-center gap-2"><ArrowLeft className="w-4 h-4"/>Go Back</button>
          <Link to="/" className="btn-primary flex items-center gap-2"><Home className="w-4 h-4"/>Home</Link>
        </div>
      </div>
    </div>
  )
}
