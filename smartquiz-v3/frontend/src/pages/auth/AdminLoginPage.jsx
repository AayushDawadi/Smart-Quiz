import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../../redux/slices/authSlice'
import { Brain, Mail, Lock, Eye, EyeOff, ArrowRight, Shield, Cpu, Users, BarChart3, Settings } from 'lucide-react'
import ThemeToggle from '../../components/common/ThemeToggle'

const adminFeatures = [
  { icon:Users,    label:'User Management', desc:'Manage all platform users' },
  { icon:BarChart3,label:'Analytics',        desc:'Real-time platform insights' },
  { icon:Cpu,      label:'Quiz Control',     desc:'Create and manage quizzes' },
  { icon:Settings, label:'System Config',    desc:'Full platform configuration' },
]

export default function AdminLoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, token, user } = useSelector(s => s.auth)
  const [form, setForm]     = useState({ email:'', password:'' })
  const [showPass, setShowPass] = useState(false)
  const [error, setError]   = useState('')

  // Redirect if already logged in as admin
  useEffect(() => {
    if (token && user) {
      if (user.role === 'admin') navigate('/admin')
      else setError('Access denied. Admin credentials required.')
    }
  }, [token, user, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const action = await dispatch(login(form))
    // login fulfilled → payload has user data
    if (action.payload && action.payload.role !== 'admin') {
      setError('Access denied. This portal is for administrators only.')
    }
  }

  return (
    <div className="min-h-screen flex transition-colors duration-200" style={{background:'linear-gradient(135deg,#0f172a 0%,#1e1b4b 50%,#0f172a 100%)'}}>
      {/* Left panel */}
      <div className="hidden lg:flex flex-col w-1/2 p-12 relative overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-indigo-500 rounded-full opacity-10 float-anim"/>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-purple-500 rounded-full opacity-10 float-anim" style={{animationDelay:'2s'}}/>
        <div className="flex items-center gap-3 mb-16 relative z-10">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}><Brain className="w-6 h-6 text-white"/></div>
          <span className="font-bold text-xl text-white">SmartQuiz</span>
          <span className="ml-1 px-2 py-0.5 rounded-full bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 text-xs font-semibold">Admin</span>
        </div>
        <div className="relative z-10 flex-1 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center"><Shield className="w-8 h-8 text-indigo-400"/></div>
            <div><p className="text-indigo-300 text-sm font-medium">Secure Access</p><h1 className="text-white font-bold text-2xl">Admin Control Panel</h1></div>
          </div>
          <p className="text-slate-400 text-lg leading-relaxed mb-10">Full platform management with real-time analytics, user control, and quiz administration.</p>
          <div className="space-y-4">
            {adminFeatures.map(({ icon:Icon, label, desc }) => (
              <div key={label} className="flex items-center gap-4 p-4 rounded-2xl border border-white/5 bg-white/5 backdrop-blur">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0"><Icon className="w-5 h-5 text-indigo-400"/></div>
                <div><p className="text-white font-semibold text-sm">{label}</p><p className="text-slate-400 text-xs">{desc}</p></div>
              </div>
            ))}
          </div>
        </div>
        <p className="text-slate-600 text-xs relative z-10">© 2024 SmartQuiz. All rights reserved.</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8 relative">
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <ThemeToggle/>
          <a href="/eligibility-test" className="text-xs text-slate-500 hover:text-indigo-400 transition-colors">User Login →</a>
        </div>
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}><Brain className="w-5 h-5 text-white"/></div>
            <span className="font-bold text-xl text-white">SmartQuiz Admin</span>
          </div>
          <div className="anim-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-sm font-medium mb-6">
              <Shield className="w-4 h-4"/> Administrator Portal
            </div>
            <h2 className="text-3xl font-bold text-white mb-1">Admin Sign In</h2>
            <p className="text-slate-400 mb-8">Restricted access. Authorized personnel only.</p>
          </div>

          <div className="anim-up-1" style={{background:'rgba(255,255,255,0.05)',backdropFilter:'blur(20px)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:'24px',padding:'32px'}}>
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl mb-5 text-red-400 text-sm">
                <Shield className="w-4 h-4 shrink-0"/>{error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Admin Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500"/>
                  <input type="email" required placeholder="admin@smartquiz.com" value={form.email}
                    onChange={e=>setForm({...form,email:e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pl-11 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"/>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500"/>
                  <input type={showPass?'text':'password'} required placeholder="••••••••" value={form.password}
                    onChange={e=>setForm({...form,password:e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pl-11 pr-11 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"/>
                  <button type="button" onClick={()=>setShowPass(!showPass)} className="absolute right-3.5 top-3.5 text-slate-500 hover:text-slate-300">
                    {showPass?<EyeOff className="w-4 h-4"/>:<Eye className="w-4 h-4"/>}
                  </button>
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full py-3.5">
                {loading?<><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full spin-anim mr-2"/>Authenticating...</>:<>Access Admin Panel <ArrowRight className="w-4 h-4 ml-2"/></>}
              </button>
            </form>
            <div className="mt-6 pt-5 border-t border-white/10">
              <p className="text-slate-500 text-sm text-center">Sample Admin Credentials (Testing)</p>
              <button onClick={()=>setForm({email:'admin@smartquiz.com',password:'Admin@123456'})}
                className="w-full mt-2 py-2 text-sm rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/30 transition-all">
                <Shield className="w-4 h-4 inline mr-1.5 -mt-0.5"/> Fill Admin Credentials
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
