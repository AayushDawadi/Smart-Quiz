import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../redux/slices/authSlice'
import { Brain, Trophy, LayoutDashboard, BookOpen, User, LogOut, Menu, X, Shield, History, ChevronDown } from 'lucide-react'
import ThemeToggle from '../common/ThemeToggle'

export default function Navbar() {
  const dispatch   = useDispatch()
  const navigate   = useNavigate()
  const location   = useLocation()
  const { user }   = useSelector(s => s.auth)
  const [open, setOpen]           = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const handleLogout = () => { dispatch(logout()); navigate('/') }
  const isActive = p => location.pathname === p || (p !== '/' && location.pathname.startsWith(p))

  const navItems = user?.role === 'admin'
    ? [{ to:'/admin', icon:Shield, label:'Dashboard' }, { to:'/admin/users', icon:User, label:'Users' }, { to:'/admin/quizzes', icon:BookOpen, label:'Quizzes' }, { to:'/admin/categories', icon:LayoutDashboard, label:'Categories' }]
    : [{ to:'/dashboard', icon:LayoutDashboard, label:'Dashboard' }, { to:'/quizzes', icon:BookOpen, label:'Quizzes' }, { to:'/leaderboard', icon:Trophy, label:'Leaderboard' }, { to:'/history', icon:History, label:'History' }]

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to={user ? (user.role==='admin' ? '/admin' : '/dashboard') : '/'} className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-glow" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}>
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl gradient-text">SmartQuiz</span>
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {user ? (
              <>
                {navItems.map(({ to, icon:Icon, label }) => (
                  <Link key={to} to={to} className={`nav-link ${isActive(to) ? 'active' : ''}`}>
                    <Icon className="w-4 h-4" />{label}
                  </Link>
                ))}
                <ThemeToggle className="ml-1" />
                <div className="relative ml-1">
                  <button onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-glow" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}>
                      {user.fullName?.[0]?.toUpperCase()}
                    </div>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200 hidden lg:block">{user.fullName?.split(' ')[0]}</span>
                    <ChevronDown className="w-3 h-3 text-slate-400" />
                  </button>
                  {profileOpen && (
                    <div className="absolute right-0 top-full mt-1 w-52 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 p-2 z-50">
                      <div className="px-3 py-2 mb-1 border-b border-slate-100 dark:border-slate-700">
                        <p className="font-semibold text-slate-800 dark:text-white text-sm">{user.fullName}</p>
                        <p className="text-slate-400 text-xs capitalize">{user.role}</p>
                      </div>
                      <Link to="/profile" onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/30 text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 text-sm transition-all">
                        <User className="w-4 h-4" />My Profile
                      </Link>
                      <button onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 text-sm mt-1 transition-all">
                        <LogOut className="w-4 h-4" />Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <Link to="/eligibility-test" className="btn-secondary text-sm py-2 px-4">Take Test</Link>
                <Link to="/register"         className="btn-primary  text-sm py-2 px-4">Get Started</Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all" onClick={() => setOpen(!open)}>
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden py-3 border-t border-slate-100 dark:border-slate-700 space-y-1 pb-4">
            {user ? (
              <>
                <div className="flex items-center gap-3 px-4 py-2 mb-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shadow-glow" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}>
                    {user.fullName?.[0]?.toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-white">{user.fullName}</p>
                    <p className="text-xs text-slate-400 capitalize">{user.role}</p>
                  </div>
                </div>
                {navItems.map(({ to, icon:Icon, label }) => (
                  <Link key={to} to={to} onClick={() => setOpen(false)} className={`nav-link ${isActive(to) ? 'active' : ''}`}>
                    <Icon className="w-4 h-4" />{label}
                  </Link>
                ))}
                <Link to="/profile" onClick={() => setOpen(false)} className="nav-link"><User className="w-4 h-4" />Profile</Link>
                <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 text-sm font-medium transition-all">
                  <LogOut className="w-4 h-4" />Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/eligibility-test" onClick={() => setOpen(false)} className="block text-center btn-secondary w-full mb-2">Take Eligibility Test</Link>
                <Link to="/register"         onClick={() => setOpen(false)} className="block text-center btn-primary w-full">Get Started Free</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
