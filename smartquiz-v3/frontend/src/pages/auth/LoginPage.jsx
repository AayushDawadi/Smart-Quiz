import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../../redux/slices/authSlice'
import { Brain, Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle, FlaskConical, Calculator, Landmark, Dumbbell, Cpu, Sparkles } from 'lucide-react'
import ThemeToggle from '../../components/common/ThemeToggle'
import toast from 'react-hot-toast'

const floatingCards = [
  { icon: FlaskConical, label: 'Science',  color: '#6366f1', delay: '0s' },
  { icon: Calculator,   label: 'Math',     color: '#f59e0b', delay: '1s' },
  { icon: Landmark,     label: 'History',  color: '#ef4444', delay: '2s' },
  { icon: Dumbbell,     label: 'Sports',   color: '#22c55e', delay: '1.5s' },
  { icon: Cpu,          label: 'IT',       color: '#06b6d4', delay: '0.5s' },
]

export default function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, token, user } = useSelector(s => s.auth)
  const [form, setForm]     = useState({ email:'', password:'' })
  const [showPass, setShowPass] = useState(false)

  useEffect(() => {
    if (!token || !user) return
    // This is the regular User Login page — admin accounts must sign in
    // through the dedicated Admin Portal instead.
    if (user.role === 'admin') {
      toast.error('Admin accounts must sign in through the Admin Portal.')
      navigate('/admin-login', { replace: true })
      return
    }
    navigate('/dashboard', { replace: true })
  }, [token, user, navigate])

  const handleSubmit = (e) => { e.preventDefault(); dispatch(login(form)) }
  const fillDemo = () => setForm({ email:'demo@smartquiz.com', password:'Demo@12345' })

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col w-1/2 relative overflow-hidden" style={{background:'linear-gradient(135deg,#6366f1 0%,#4f46e5 60%,#4338ca 100%)'}}>
        <div className="absolute inset-0">
          <div className="orb w-80 h-80 bg-purple-500 -top-20 -right-20" style={{opacity:0.3}} />
          <div className="orb w-64 h-64 bg-cyan-500 bottom-10 -left-10" style={{opacity:0.2,animationDelay:'3s'}} />
        </div>
        {/* Floating category cards */}
        <div className="absolute inset-0 flex items-center justify-center">
          {floatingCards.map(({ icon:Icon, label, color, delay }, i) => {
            const positions = [
              'top-24 left-10', 'top-32 right-12', 'top-1/2 left-6 -translate-y-1/2',
              'bottom-32 left-14', 'bottom-24 right-10'
            ]
            return (
              <div key={label} className={`absolute ${positions[i]} flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/15 backdrop-blur border border-white/20 shadow-lg float-anim`}
                style={{animationDelay: delay}}>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{backgroundColor: color+'30', border:`1px solid ${color}60`}}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-semibold text-sm">{label}</span>
              </div>
            )
          })}
        </div>
        <div className="relative z-10 flex flex-col h-full p-12">
          <Link to="/" className="flex items-center gap-2.5 mb-auto">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center"><Brain className="w-5 h-5 text-white"/></div>
            <span className="font-bold text-xl text-white">SmartQuiz</span>
          </Link>
          <div className="mb-12">
            <h2 className="text-4xl font-extrabold text-white mb-4">Learn Smarter<br/>Every Day</h2>
            <p className="text-indigo-200 text-lg leading-relaxed">AI-powered quizzes that adapt to your knowledge level and help you master any topic.</p>
            <div className="mt-8 space-y-3">
              {['375+ expertly crafted questions','AI-powered recommendations','Real-time global leaderboard','Detailed performance analytics'].map(f => (
                <div key={f} className="flex items-center gap-3 text-indigo-100">
                  <CheckCircle className="w-5 h-5 text-green-300 shrink-0"/><span className="text-sm">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8 relative">
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <ThemeToggle />
          <Link to="/admin-login" className="text-xs text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Admin Login →</Link>
        </div>
        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}><Brain className="w-5 h-5 text-white"/></div>
            <span className="font-bold text-xl gradient-text">SmartQuiz</span>
          </Link>
          <div className="mb-8 anim-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-medium mb-4">
              <CheckCircle className="w-4 h-4"/> Eligibility Test Passed!
            </div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Welcome back!</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Sign in to continue your learning journey</p>
          </div>
          <div className="card anim-up-1">
            <button onClick={fillDemo} className="w-full mb-6 py-2.5 px-3 text-sm rounded-xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 font-medium transition-all border border-indigo-100 dark:border-indigo-800 flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4"/> Fill Demo Account
            </button>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400"/>
                  <input type="email" required placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="input-field pl-11"/>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400"/>
                  <input type={showPass?'text':'password'} required placeholder="••••••••" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} className="input-field pl-11 pr-11"/>
                  <button type="button" onClick={()=>setShowPass(!showPass)} className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                    {showPass?<EyeOff className="w-4 h-4"/>:<Eye className="w-4 h-4"/>}
                  </button>
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full py-3.5">
                {loading?<><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full spin-anim mr-2"/>Signing in...</>:<>Sign In <ArrowRight className="w-4 h-4 ml-2"/></>}
              </button>
            </form>
            <p className="text-center text-slate-500 dark:text-slate-400 text-sm mt-5">
              Don't have an account? <Link to="/register" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:text-indigo-700">Create one free</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
