import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import api from '../../services/api'
import { Users, BookOpen, BarChart3, HelpCircle, Trophy, TrendingUp, ChevronRight } from 'lucide-react'
export default function AdminDashboard() {
  const [stats, setStats] = useState(null); const [loading, setLoading] = useState(true)
  useEffect(() => { api.get('/admin/stats').then(r=>{setStats(r.data.data);setLoading(false)}).catch(()=>setLoading(false)) }, [])
  const cards = stats?[
    {label:'Users',value:stats.totalUsers,icon:Users,color:'text-indigo-600 dark:text-indigo-400',bg:'soft-indigo',link:'/admin/users'},
    {label:'Quizzes',value:stats.totalQuizzes,icon:BookOpen,color:'text-green-600 dark:text-green-400',bg:'soft-green',link:'/admin/quizzes'},
    {label:'Attempts',value:stats.totalResults,icon:BarChart3,color:'text-purple-600 dark:text-purple-400',bg:'soft-purple',link:'#'},
    {label:'Questions',value:stats.totalQuestions,icon:HelpCircle,color:'text-amber-600 dark:text-amber-400',bg:'soft-amber',link:'/admin/questions'},
    {label:'Categories',value:stats.totalCategories,icon:Trophy,color:'text-pink-600 dark:text-pink-400',bg:'soft-red',link:'/admin/categories'},
    {label:'Avg Score',value:`${stats.averageScore}%`,icon:TrendingUp,color:'text-cyan-600 dark:text-cyan-400',bg:'soft-cyan',link:'#'},
  ]:[]
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <Navbar/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div><h1 className="text-3xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1><p className="text-slate-500 dark:text-slate-400 mt-1">Platform overview and management</p></div>
          <span className="badge badge-primary px-4 py-2 text-sm">👑 Administrator</span>
        </div>
        <div className="flex gap-3 mb-8 flex-wrap">
          {[{to:'/admin/users',l:'👥 Users'},{to:'/admin/quizzes',l:'📝 Quizzes'},{to:'/admin/categories',l:'🗂️ Categories'},{to:'/admin/questions',l:'❓ Questions'}].map(({to,l})=>(
            <Link key={to} to={to} className="btn-secondary text-sm py-2 flex items-center gap-1">{l}<ChevronRight className="w-3 h-3"/></Link>
          ))}
        </div>
        {loading?<div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">{[...Array(6)].map((_,i)=><div key={i} className="h-28 shimmer rounded-2xl"/>)}</div>:(
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {cards.map(({label,value,icon:Icon,color,bg,link},i)=>(
              <Link key={label} to={link} className={`${bg} rounded-2xl p-5 hover:-translate-y-1 transition-all duration-200 anim-up`} style={{animationDelay:`${i*0.05}s`}}>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm"><Icon className={`w-5 h-5 ${color}`}/></div>
                  <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600"/>
                </div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{label}</p>
              </Link>
            ))}
          </div>
        )}
        {stats?.recentResults?.length>0&&(
          <div className="card">
            <h2 className="font-bold text-slate-900 dark:text-white mb-5">Recent Quiz Attempts</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-slate-100 dark:border-slate-700">{['User','Quiz','Score','Status','Date'].map(h=><th key={h} className="text-left py-3 text-slate-400 dark:text-slate-500 font-medium text-xs uppercase tracking-wide">{h}</th>)}</tr></thead>
                <tbody>{stats.recentResults.map(r=>(
                  <tr key={r._id} className="border-b border-slate-50 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all">
                    <td className="py-3 font-medium text-slate-800 dark:text-slate-200">{r.user?.fullName||'—'}</td>
                    <td className="py-3 text-slate-600 dark:text-slate-400 max-w-[150px] truncate">{r.quiz?.title||'—'}</td>
                    <td className={`py-3 font-bold ${r.percentage>=60?'text-green-600 dark:text-green-400':'text-red-500'}`}>{r.percentage}%</td>
                    <td className="py-3"><span className={`badge ${r.passed?'badge-success':'badge-danger'}`}>{r.passed?'Passed':'Failed'}</span></td>
                    <td className="py-3 text-slate-400">{new Date(r.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
