import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchQuizzes, fetchCategories } from '../../redux/slices/quizSlice'
import Navbar from '../../components/layout/Navbar'
import { Search, BookOpen, Clock, Star, ChevronRight } from 'lucide-react'

export default function QuizListPage() {
  const dispatch = useDispatch()
  const { quizzes, categories, loading } = useSelector(s => s.quiz)
  const [search, setSearch] = useState('')
  const [selCat, setSelCat] = useState('')
  const [selDiff, setSelDiff] = useState('')
  useEffect(() => { dispatch(fetchCategories()); dispatch(fetchQuizzes()) }, [dispatch])
  const filtered = quizzes.filter(q => q.title.toLowerCase().includes(search.toLowerCase()) && (!selCat||q.category?._id===selCat) && (!selDiff||q.difficulty===selDiff))
  const diffBadge = { beginner:'badge-success', intermediate:'badge-warning', advanced:'badge-danger' }
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <Navbar/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8"><h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-1">Browse Quizzes</h1><p className="text-slate-500 dark:text-slate-400">Choose a quiz and test your knowledge</p></div>
        <div className="card mb-5 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1"><Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400"/><input type="text" placeholder="Search quizzes..." value={search} onChange={e=>setSearch(e.target.value)} className="input-field pl-11"/></div>
          <select value={selCat} onChange={e=>setSelCat(e.target.value)} className="input-field sm:w-44"><option value="">All Categories</option>{categories.map(c=><option key={c._id} value={c._id}>{c.icon} {c.name}</option>)}</select>
          <select value={selDiff} onChange={e=>setSelDiff(e.target.value)} className="input-field sm:w-40"><option value="">All Levels</option><option value="beginner">🟢 Beginner</option><option value="intermediate">🟡 Intermediate</option><option value="advanced">🔴 Advanced</option></select>
        </div>
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
          {[{_id:'',name:'All',icon:'📋'},...categories].map(c=>(
            <button key={c._id} onClick={()=>setSelCat(c._id)} className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${selCat===c._id?'text-white shadow-glow':'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-600'}`} style={selCat===c._id?{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}:{}}>{c.icon} {c.name}</button>
          ))}
        </div>
        <p className="text-slate-400 dark:text-slate-500 text-sm mb-4">{filtered.length} quiz{filtered.length!==1?'zes':''} found</p>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">{[...Array(6)].map((_,i)=><div key={i} className="h-52 shimmer"/>)}</div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((quiz,i)=>(
              <Link key={quiz._id} to={`/quiz/${quiz._id}`} className="card-hover flex flex-col group anim-up" style={{animationDelay:`${i*0.04}s`}}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2"><span className="text-2xl">{quiz.category?.icon||'📚'}</span><span className="text-slate-500 dark:text-slate-400 text-xs">{quiz.category?.name}</span></div>
                  <span className={`badge ${diffBadge[quiz.difficulty]} capitalize`}>{quiz.difficulty}</span>
                </div>
                <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{quiz.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 flex-1 leading-relaxed line-clamp-2">{quiz.description}</p>
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700">
                  <div className="flex gap-3 text-xs text-slate-400 dark:text-slate-500">
                    <span className="flex items-center gap-1"><BookOpen className="w-3 h-3"/>{quiz.questions?.length} Qs</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3"/>{quiz.timeLimit}min</span>
                    <span className="flex items-center gap-1"><Star className="w-3 h-3"/>{quiz.passingScore}%</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 transition-all"/>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="card text-center py-20"><div className="text-6xl mb-4">🔍</div><h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">No quizzes found</h3><p className="text-slate-400 dark:text-slate-500">Try adjusting your filters</p></div>
        )}
      </div>
    </div>
  )
}
