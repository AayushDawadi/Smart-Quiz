import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchMyResults } from '../../redux/slices/resultSlice'
import Navbar from '../../components/layout/Navbar'
import { Clock, CheckCircle, XCircle, ChevronRight } from 'lucide-react'
export default function HistoryPage() {
  const dispatch = useDispatch()
  const { results, loading } = useSelector(s => s.result)
  useEffect(() => { dispatch(fetchMyResults()) }, [dispatch])
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <Navbar/>
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-1">Quiz History</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-6">All your past quiz attempts</p>
        {loading?<div className="space-y-3">{[...Array(5)].map((_,i)=><div key={i} className="h-20 shimmer rounded-2xl"/>)}</div>
        :results.length>0?(
          <div className="space-y-3">
            {results.map((r,i)=>(
              <Link key={r._id} to={`/result/${r._id}`} className="card flex items-center justify-between hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-700 transition-all group anim-up" style={{animationDelay:`${i*0.04}s`}}>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0 ${r.passed?'bg-green-100 dark:bg-green-900/30':'bg-red-50 dark:bg-red-900/20'}`}>{r.quiz?.category?.icon||'📚'}</div>
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-white">{r.quiz?.title||'Quiz'}</p>
                    <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3"/>{new Date(r.createdAt).toLocaleDateString()}</span>
                      <span className="badge badge-primary capitalize">{r.quiz?.difficulty}</span>
                      <span>{r.correctAnswers}/{r.correctAnswers+r.wrongAnswers} correct</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className={`text-xl font-bold ${r.percentage>=75?'text-green-600 dark:text-green-400':r.percentage>=50?'text-amber-500':'text-red-500'}`}>{r.percentage}%</p>
                    <div className="flex items-center gap-1 justify-end text-xs">
                      {r.passed?<><CheckCircle className="w-3 h-3 text-green-500"/><span className="text-green-600 dark:text-green-400">Passed</span></>:<><XCircle className="w-3 h-3 text-red-400"/><span className="text-red-500">Failed</span></>}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 transition-all"/>
                </div>
              </Link>
            ))}
          </div>
        ):(
          <div className="card text-center py-20">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">No history yet</h3>
            <p className="text-slate-400 dark:text-slate-500 mb-6">Take your first quiz to see it here!</p>
            <Link to="/quizzes" className="btn-primary inline-flex">Browse Quizzes</Link>
          </div>
        )}
      </div>
    </div>
  )
}
