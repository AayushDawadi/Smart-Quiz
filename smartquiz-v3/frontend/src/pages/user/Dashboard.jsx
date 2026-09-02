import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchMyResults, fetchAnalytics, fetchRecommendations } from '../../redux/slices/resultSlice'
import { fetchQuizzes } from '../../redux/slices/quizSlice'
import Navbar from '../../components/layout/Navbar'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js'
import { BookOpen, Trophy, Target, TrendingUp, ArrowRight, Brain, Zap, Clock, Flame, ChevronRight } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

const quotes = [
  'The expert in anything was once a beginner.',
  'Learning never exhausts the mind. — Leonardo da Vinci',
  'An investment in knowledge pays the best interest.',
  'The beautiful thing about learning is nobody can take it away.',
  'Education is the passport to the future.',
]

export default function Dashboard() {
  const dispatch = useDispatch()
  const { user } = useSelector(s => s.auth)
  const { results, analytics, recommendations } = useSelector(s => s.result)
  const { quizzes } = useSelector(s => s.quiz)
  const { isDark } = useTheme()
  const [quote] = useState(quotes[Math.floor(Math.random() * quotes.length)])

  useEffect(() => {
    dispatch(fetchMyResults()); dispatch(fetchAnalytics())
    dispatch(fetchRecommendations()); dispatch(fetchQuizzes())
  }, [dispatch])

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening'
  const bestScore = results.length ? Math.max(...results.map(r => r.percentage)) : 0

  const gridColor = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'
  const tickColor = isDark ? '#94a3b8' : '#64748b'

  const lineData = {
    labels: analytics?.scoreHistory?.map(h => new Date(h.date).toLocaleDateString('en-US',{month:'short',day:'numeric'})) || [],
    datasets: [{
      label:'Score %', data: analytics?.scoreHistory?.map(h => h.score) || [],
      borderColor:'#6366f1', backgroundColor: isDark ? 'rgba(99,102,241,0.08)' : 'rgba(99,102,241,0.06)',
      fill:true, tension:0.4, pointBackgroundColor:'#6366f1', pointRadius:5, pointHoverRadius:7,
    }]
  }
  const lineOptions = {
    responsive:true,
    plugins:{ legend:{display:false}, tooltip:{backgroundColor: isDark?'#1e293b':'#0f172a', titleColor:'#94a3b8', bodyColor:'#fff', padding:12, cornerRadius:10} },
    scales:{
      x:{ grid:{display:false}, ticks:{color:tickColor, font:{size:11}} },
      y:{ min:0, max:100, grid:{color:gridColor}, ticks:{color:tickColor, callback:v=>v+'%'} }
    }
  }

  const stats = [
    { label:'Quizzes Taken', value:analytics?.totalQuizzes||0,   icon:BookOpen, color:'text-indigo-600 dark:text-indigo-400', bg:'bg-soft-indigo' },
    { label:'Average Score',  value:`${analytics?.averageScore||0}%`, icon:Target,   color:'text-green-600 dark:text-green-400',  bg:'bg-soft-green' },
    { label:'Best Score',     value:`${bestScore}%`,               icon:Trophy,   color:'text-amber-600 dark:text-amber-400',  bg:'bg-soft-amber' },
    { label:'Streak',         value:`${user?.streak?.current||0}`, icon:Flame,    color:'text-red-500 dark:text-red-400',      bg:'bg-soft-red' },
  ]

  const bestCat  = analytics?.categories?.sort((a,b)=>b.averageScore-a.averageScore)[0]
  const worstCat = analytics?.categories?.sort((a,b)=>a.averageScore-b.averageScore)[0]

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
      <Navbar/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

        {/* Welcome */}
        <div className="rounded-3xl p-8 text-white relative overflow-hidden anim-up" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-20 translate-x-20"/>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-white opacity-5 rounded-full translate-y-10 -translate-x-10"/>
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-indigo-200 text-sm font-medium mb-1">{greeting} 👋</p>
              <h1 className="text-2xl sm:text-3xl font-bold mb-1">{user?.fullName}</h1>
              <p className="text-indigo-200 text-sm italic">"{quote}"</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {user?.badges?.slice(0,3).map((b,i)=>(
                <div key={i} title={b.name} className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl cursor-pointer hover:scale-110 transition-all" style={{background:'rgba(255,255,255,0.15)'}}>
                  {b.icon}
                </div>
              ))}
              {(!user?.badges || user.badges.length===0) && <p className="text-indigo-200 text-sm self-center">Complete quizzes to earn badges! 🏅</p>}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ label, value, icon:Icon, color, bg }, i) => (
            <div key={label} className="stat-card hover:-translate-y-1 transition-all duration-200 anim-up" style={{animationDelay:`${i*0.05+0.1}s`}}>
              <div className={`w-11 h-11 ${bg} rounded-2xl flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${color}`}/>
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Best / Worst */}
        {analytics?.categories?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="soft-green rounded-2xl p-5 flex items-center gap-4 anim-up-2">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/40 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">💪</div>
              <div>
                <span className="section-label text-green-600 dark:text-green-400">Strongest Category</span>
                <p className="font-bold text-slate-800 dark:text-white text-lg">{bestCat?.name||'—'}</p>
                <p className="text-green-600 dark:text-green-400 font-semibold text-sm">{bestCat?.averageScore||0}% average</p>
              </div>
            </div>
            <div className="soft-amber rounded-2xl p-5 flex items-center gap-4 anim-up-3">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/40 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">📖</div>
              <div>
                <span className="section-label text-amber-600 dark:text-amber-400">Needs Improvement</span>
                <p className="font-bold text-slate-800 dark:text-white text-lg">{worstCat?.name||'—'}</p>
                <p className="text-amber-600 dark:text-amber-400 font-semibold text-sm">{worstCat?.averageScore||0}% average</p>
              </div>
            </div>
          </div>
        )}

        {/* Chart + AI */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="card lg:col-span-2 anim-left">
            <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-5">
              <TrendingUp className="w-5 h-5 text-indigo-500"/>Score Trend
            </h2>
            {analytics?.scoreHistory?.length > 0
              ? <Line data={lineData} options={lineOptions}/>
              : <div className="h-44 flex flex-col items-center justify-center gap-3 text-slate-400 dark:text-slate-500">
                  <BookOpen className="w-10 h-10 opacity-30"/>
                  <p className="text-sm">Take quizzes to see your score trend!</p>
                  <Link to="/quizzes" className="btn-primary text-sm py-2 px-4">Start a Quiz</Link>
                </div>
            }
          </div>
          <div className="card anim-right">
            <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-purple-500"/>AI Insights
            </h2>
            {recommendations ? (
              <div className="space-y-3">
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{recommendations.recommendationText}</p>
                <div className="space-y-2">
                  {recommendations.insights?.slice(0,3).map((ins,i)=>(
                    <div key={i} className="flex items-start gap-2 p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl">
                      <Zap className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5"/>
                      <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">{ins}</p>
                    </div>
                  ))}
                </div>
                {recommendations.suggestedDifficulty && (
                  <div className="rounded-xl p-3 text-center text-white text-sm" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}>
                    <p className="opacity-80 text-xs">Suggested Level</p>
                    <p className="font-bold capitalize">{recommendations.suggestedDifficulty}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center text-slate-400 dark:text-slate-500 py-8">
                <Brain className="w-12 h-12 mx-auto mb-3 opacity-30"/>
                <p className="text-sm">Take a quiz to unlock AI insights!</p>
              </div>
            )}
          </div>
        </div>

        {/* Category perf */}
        {analytics?.categories?.length > 0 && (
          <div className="card anim-up">
            <h2 className="font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
              <Target className="w-5 h-5 text-green-500"/>Category Performance
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {analytics.categories.map(cat=>(
                <div key={cat.name} className="bg-slate-50 dark:bg-slate-700/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-700">
                  <p className="text-slate-700 dark:text-slate-300 font-semibold text-sm mb-2">{cat.name}</p>
                  <div className="progress-bar mb-2">
                    <div className={`progress-fill ${cat.averageScore>=75?'progress-fill-green':cat.averageScore<50?'progress-fill-red':''}`} style={{width:`${cat.averageScore}%`}}/>
                  </div>
                  <p className="text-slate-900 dark:text-white font-bold text-xl">{cat.averageScore}%</p>
                  <p className="text-slate-400 text-xs">{cat.attempts} attempt{cat.attempts!==1?'s':''}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent + Quick Start */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2"><Clock className="w-5 h-5 text-slate-400"/>Recent Activity</h2>
              <Link to="/history" className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold hover:text-indigo-700">View all →</Link>
            </div>
            {results.length > 0 ? (
              <div className="space-y-2">
                {results.slice(0,4).map(r=>(
                  <Link key={r._id} to={`/result/${r._id}`} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all group">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${r.passed?'bg-green-100 dark:bg-green-900/30':'bg-red-50 dark:bg-red-900/20'}`}>{r.quiz?.category?.icon||'📚'}</div>
                      <div>
                        <p className="text-slate-800 dark:text-slate-200 text-sm font-semibold">{r.quiz?.title||'Quiz'}</p>
                        <p className="text-slate-400 text-xs">{new Date(r.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <p className={`font-bold text-lg ${r.percentage>=75?'text-green-600 dark:text-green-400':r.percentage>=50?'text-amber-500':'text-red-500'}`}>{r.percentage}%</p>
                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 transition-all"/>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-400 dark:text-slate-500">
                <p className="text-sm mb-2">No activity yet.</p>
                <Link to="/quizzes" className="text-indigo-600 dark:text-indigo-400 text-sm font-medium">Take your first quiz →</Link>
              </div>
            )}
          </div>
          <div className="card">
            <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4"><Zap className="w-5 h-5 text-cyan-500"/>Quick Start</h2>
            <div className="space-y-2">
              {quizzes.slice(0,4).map(q=>(
                <Link key={q._id} to={`/quiz/${q._id}`} className="flex items-center justify-between p-3 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all group border border-transparent hover:border-indigo-100 dark:hover:border-indigo-800">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{q.category?.icon||'📚'}</span>
                    <div>
                      <p className="text-slate-800 dark:text-slate-200 text-sm font-semibold">{q.title}</p>
                      <p className="text-slate-400 text-xs capitalize">{q.difficulty} • {q.questions?.length} Qs • {q.timeLimit}min</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 transition-all"/>
                </Link>
              ))}
              <Link to="/quizzes" className="btn-primary w-full flex items-center justify-center gap-2 mt-3 py-3">Browse All Quizzes <ArrowRight className="w-4 h-4"/></Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
