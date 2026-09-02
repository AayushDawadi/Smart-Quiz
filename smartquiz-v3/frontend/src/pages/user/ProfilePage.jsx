import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { updateProfile, changePassword } from '../../redux/slices/authSlice'
import Navbar from '../../components/layout/Navbar'
import { User, Lock, Save, Eye, EyeOff, Shield } from 'lucide-react'
export default function ProfilePage() {
  const dispatch = useDispatch()
  const { user, loading } = useSelector(s => s.auth)
  const [tab, setTab] = useState('profile')
  const [form, setForm] = useState({ fullName:user?.fullName||'', avatar:user?.avatar||'' })
  const [passForm, setPassForm] = useState({ currentPassword:'', newPassword:'', confirmPassword:'' })
  const [showPass, setShowPass] = useState(false)
  const [passError, setPassError] = useState('')
  const handleProfile = (e) => { e.preventDefault(); dispatch(updateProfile(form)) }
  const handlePassword = (e) => {
    e.preventDefault(); setPassError('')
    if (passForm.newPassword!==passForm.confirmPassword) return setPassError('Passwords do not match')
    if (passForm.newPassword.length<6) return setPassError('Min 6 characters')
    dispatch(changePassword({ currentPassword:passForm.currentPassword, newPassword:passForm.newPassword }))
    setPassForm({ currentPassword:'', newPassword:'', confirmPassword:'' })
  }
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <Navbar/>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">My Profile</h1>
        <div className="card mb-6 flex items-center gap-5 anim-up">
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center text-3xl font-bold text-white flex-shrink-0 shadow-glow" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}>{user?.fullName?.[0]?.toUpperCase()}</div>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{user?.fullName}</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">{user?.email}</p>
            <div className="flex gap-2 mt-2 flex-wrap">
              <span className={`badge ${user?.role==='admin'?'badge-primary':'badge-success'}`}>{user?.role==='admin'?'👑 Admin':'🎓 Student'}</span>
              {user?.badges?.slice(0,3).map((b,i)=><span key={i} className="badge badge-success">{b.icon} {b.name}</span>)}
            </div>
          </div>
        </div>
        <div className="flex gap-2 mb-5">
          {[{id:'profile',icon:User,label:'Edit Profile'},{id:'password',icon:Lock,label:'Change Password'}].map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${tab===t.id?'text-white shadow-glow':'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'}`} style={tab===t.id?{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}:{}}>
              <t.icon className="w-4 h-4"/>{t.label}
            </button>
          ))}
        </div>
        {tab==='profile'?(
          <div className="card anim-scale">
            <form onSubmit={handleProfile} className="space-y-4">
              <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Full Name</label><input type="text" value={form.fullName} onChange={e=>setForm({...form,fullName:e.target.value})} className="input-field"/></div>
              <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email <span className="text-slate-400 font-normal">(cannot change)</span></label><input type="email" value={user?.email} disabled className="input-field opacity-50 cursor-not-allowed"/></div>
              <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Avatar URL <span className="text-slate-400 font-normal">(optional)</span></label><input type="url" value={form.avatar} onChange={e=>setForm({...form,avatar:e.target.value})} className="input-field" placeholder="https://..."/></div>
              <button type="submit" disabled={loading} className="btn-primary">
                {loading?<div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full spin-anim mr-2"/>:<Save className="w-4 h-4 mr-2"/>}Save Changes
              </button>
            </form>
          </div>
        ):(
          <div className="card anim-scale">
            <div className="flex items-center gap-3 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl mb-5">
              <Shield className="w-5 h-5 text-amber-500"/><p className="text-amber-700 dark:text-amber-300 text-sm font-medium">Use a strong, unique password to keep your account secure.</p>
            </div>
            <form onSubmit={handlePassword} className="space-y-4">
              <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Current Password</label>
                <div className="relative">
                  <input type={showPass?'text':'password'} value={passForm.currentPassword} onChange={e=>setPassForm({...passForm,currentPassword:e.target.value})} className="input-field pr-11" required placeholder="••••••••"/>
                  <button type="button" onClick={()=>setShowPass(!showPass)} className="absolute right-3.5 top-3.5 text-slate-400">{showPass?<EyeOff className="w-4 h-4"/>:<Eye className="w-4 h-4"/>}</button>
                </div>
              </div>
              <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">New Password</label><input type="password" value={passForm.newPassword} onChange={e=>setPassForm({...passForm,newPassword:e.target.value})} className="input-field" required placeholder="Min. 6 characters"/></div>
              <div><label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Confirm Password</label><input type="password" value={passForm.confirmPassword} onChange={e=>setPassForm({...passForm,confirmPassword:e.target.value})} className="input-field" required placeholder="Re-enter"/></div>
              {passError&&<p className="text-red-500 text-sm">{passError}</p>}
              <button type="submit" disabled={loading} className="btn-primary">
                {loading?<div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full spin-anim mr-2"/>:<Lock className="w-4 h-4 mr-2"/>}Update Password
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
