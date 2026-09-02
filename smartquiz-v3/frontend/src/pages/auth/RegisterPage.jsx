import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { register } from '../../redux/slices/authSlice'
import { Brain, User, Mail, Lock, Eye, EyeOff, ArrowRight, Check } from 'lucide-react'
import ThemeToggle from '../../components/common/ThemeToggle'

export default function RegisterPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, token, user } = useSelector(s => s.auth)
  const [form, setForm] = useState({ fullName:'', email:'', password:'', confirmPassword:'' })
  const [showPass, setShowPass] = useState(false)
  const [errors, setErrors]     = useState({})

  useEffect(() => { if (token && user) navigate('/dashboard') }, [token, user, navigate])

  const validate = () => {
    const e = {}
    if (!form.fullName.trim() || form.fullName.length < 2) e.fullName = 'Name must be at least 2 characters'
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters'
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'
    setErrors(e); return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => { e.preventDefault(); if (validate()) dispatch(register({ fullName:form.fullName, email:form.email, password:form.password })) }
  const strength = form.password.length === 0 ? 0 : form.password.length < 6 ? 1 : form.password.length < 10 ? 2 : 3
  const strengthColors = ['','bg-red-400','bg-amber-400','bg-green-500']
  const strengthLabels = ['','Weak','Medium','Strong']

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center px-4 py-12 transition-colors duration-200">
      <div className="absolute top-4 right-4"><ThemeToggle /></div>
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}><Brain className="w-5 h-5 text-white"/></div>
          <span className="font-bold text-xl gradient-text">SmartQuiz</span>
        </Link>
        <div className="mb-8 anim-up">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Create Account</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Join thousands of learners on SmartQuiz</p>
        </div>
        <div className="card anim-up-1">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400"/>
                <input type="text" required placeholder="John Doe" value={form.fullName} onChange={e=>setForm({...form,fullName:e.target.value})} className={`input-field pl-11 ${errors.fullName?'border-red-400':''}`}/>
              </div>
              {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400"/>
                <input type="email" required placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className={`input-field pl-11 ${errors.email?'border-red-400':''}`}/>
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400"/>
                <input type={showPass?'text':'password'} required placeholder="Min. 6 characters" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} className={`input-field pl-11 pr-11 ${errors.password?'border-red-400':''}`}/>
                <button type="button" onClick={()=>setShowPass(!showPass)} className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                  {showPass?<EyeOff className="w-4 h-4"/>:<Eye className="w-4 h-4"/>}
                </button>
              </div>
              {form.password && (
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex gap-1 flex-1">{[1,2,3].map(i=><div key={i} className={`h-1.5 flex-1 rounded-full transition-all ${i<=strength?strengthColors[strength]:'bg-slate-200 dark:bg-slate-600'}`}/>)}</div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{strengthLabels[strength]}</span>
                </div>
              )}
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400"/>
                <input type="password" required placeholder="Re-enter password" value={form.confirmPassword} onChange={e=>setForm({...form,confirmPassword:e.target.value})} className={`input-field pl-11 ${errors.confirmPassword?'border-red-400':''}`}/>
                {form.password && form.password===form.confirmPassword && form.password.length>0 && <Check className="absolute right-3.5 top-3.5 w-4 h-4 text-green-500"/>}
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 mt-2">
              {loading?<><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full spin-anim mr-2"/>Creating...</>:<>Create Account <ArrowRight className="w-4 h-4 ml-2"/></>}
            </button>
          </form>
          <p className="text-center text-slate-500 dark:text-slate-400 text-sm mt-5">
            Already have an account? <Link to="/login" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:text-indigo-700">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
