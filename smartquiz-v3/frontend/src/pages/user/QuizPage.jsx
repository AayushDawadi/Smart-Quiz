import { useEffect, useState, useCallback, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchQuiz, submitQuiz, clearCurrentQuiz } from '../../redux/slices/quizSlice'
import Navbar from '../../components/layout/Navbar'
import Loading from '../../components/common/Loading'
import { Clock, ChevronLeft, ChevronRight, CheckCircle, AlertCircle, X, Volume2, VolumeX, Play } from 'lucide-react'
import { sounds } from '../../utils/sounds'

export default function QuizPage() {
  const { id } = useParams(); const dispatch = useDispatch(); const navigate = useNavigate()
  const { currentQuiz, loading, submitting, submittedResult } = useSelector(s => s.quiz)
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState({})
  const answersRef = useRef({})
  const [timeLeft, setTimeLeft] = useState(null)
  const [started, setStarted] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [soundOn, setSoundOn] = useState(sounds.isEnabled())
  const timerRef = useRef(null); const startRef = useRef(null)

  useEffect(() => { dispatch(fetchQuiz(id)); return () => { dispatch(clearCurrentQuiz()); clearInterval(timerRef.current) } }, [id, dispatch])
  useEffect(() => { if (submittedResult) navigate(`/result/${submittedResult._id}`) }, [submittedResult, navigate])

  const handleSubmit = useCallback(() => {
    clearInterval(timerRef.current); sounds.submit()
    dispatch(submitQuiz({ id, data: { answers: answersRef.current, timeTaken: Math.floor((Date.now()-startRef.current)/1000) } }))
  }, [id, dispatch])

  const startQuiz = () => {
    sounds.start(); setStarted(true); startRef.current = Date.now()
    const s = (currentQuiz?.timeLimit||15)*60; setTimeLeft(s)
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev<=120&&prev>119) sounds.timerWarn()
        if (prev<=1) { clearInterval(timerRef.current); handleSubmit(); return 0 }
        return prev-1
      })
    }, 1000)
  }

  const selectAnswer = (qId, idx) => { sounds.click(); const u={...answersRef.current,[qId]:idx}; answersRef.current=u; setAnswers(u) }
  const navQ = (dir) => { sounds.navigate(); setCurrentQ(q=>q+dir) }

  if (loading||!currentQuiz) return <Loading text="Loading quiz..."/>

  const question = currentQuiz.questions[currentQ]
  const answered = Object.keys(answers).length
  const total = currentQuiz.questions.length
  const mins = Math.floor((timeLeft||0)/60); const secs = (timeLeft||0)%60
  const isWarning = timeLeft!==null&&timeLeft<120
  const totalSecs = (currentQuiz.timeLimit||15)*60
  const C = 2*Math.PI*20
  const dashOffset = timeLeft!==null ? C-(timeLeft/totalSecs)*C : 0

  if (!started) return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors"><Navbar/>
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="card text-center anim-pop">
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-5 shadow-md" style={{background:`${currentQuiz.category?.color||'#6366f1'}20`,border:`2px solid ${currentQuiz.category?.color||'#6366f1'}30`}}>{currentQuiz.category?.icon||'📚'}</div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{currentQuiz.title}</h1>
          <p className="text-slate-500 dark:text-slate-400 mb-6">{currentQuiz.description}</p>
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[['📝',total,'Questions'],['⏱️',`${currentQuiz.timeLimit}m`,'Time'],['🎯',`${currentQuiz.passingScore}%`,'To Pass']].map(([e,v,l])=>(
              <div key={l} className="bg-slate-50 dark:bg-slate-700/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-700">
                <div className="text-2xl mb-1">{e}</div><p className="font-bold text-slate-900 dark:text-white text-xl">{v}</p><p className="text-slate-400 text-xs">{l}</p>
              </div>
            ))}
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 mb-6 text-left">
            <p className="font-semibold text-amber-800 dark:text-amber-300 mb-1 text-sm">📋 Instructions</p>
            <ul className="text-amber-700 dark:text-amber-400 text-sm space-y-1">
              <li>• Select one answer per question</li><li>• Navigate freely between questions</li>
              <li>• Timer starts when you click Start</li><li>• Unanswered questions count as wrong</li>
            </ul>
          </div>
          <button onClick={startQuiz} className="btn-primary w-full py-4 text-base"><Play className="w-5 h-5 mr-2"/>Start Quiz</button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors"><Navbar/>
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="card mb-4">
          <div className="flex items-center justify-between mb-3">
            <div><p className="text-slate-400 text-xs">{currentQuiz.title}</p><p className="font-bold text-slate-900 dark:text-white">Question {currentQ+1} <span className="text-slate-400 font-normal">of {total}</span></p></div>
            <div className="flex items-center gap-3">
              <button onClick={()=>{const s=sounds.toggle();setSoundOn(s)}} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 transition-all">
                {soundOn?<Volume2 className="w-4 h-4"/>:<VolumeX className="w-4 h-4"/>}
              </button>
              <div className={`flex items-center gap-2 px-3 py-2 rounded-xl font-bold ${isWarning?'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800':'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-800'}`}>
                <svg className="w-9 h-9" style={{transform:'rotate(-90deg)'}} viewBox="0 0 48 48">
                  <circle cx="24" cy="24" r="20" fill="none" stroke={isWarning?'#fee2e2':'#eef2ff'} strokeWidth="3"/>
                  <circle cx="24" cy="24" r="20" fill="none" stroke={isWarning?'#ef4444':'#6366f1'} strokeWidth="3" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={dashOffset} style={{transition:'stroke-dashoffset 1s linear'}}/>
                </svg>
                <span className="font-mono text-sm">{String(mins).padStart(2,'0')}:{String(secs).padStart(2,'0')}</span>
              </div>
            </div>
          </div>
          <div className="progress-bar"><div className="progress-fill" style={{width:`${(currentQ/total)*100}%`}}/></div>
          <div className="flex justify-between text-xs text-slate-400 mt-1"><span>{answered} answered</span><span>{total-answered} remaining</span></div>
        </div>

        <div className="card mb-4 anim-scale" key={currentQ}>
          <div className="mb-4"><span className="badge badge-primary">{currentQuiz.category?.name}</span></div>
          <p className="text-slate-900 dark:text-white text-lg font-semibold leading-relaxed mb-6">{question.question}</p>
          <div className="space-y-3">
            {question.options.map((opt,idx)=>{
              const isSelected = answers[question._id]===idx
              return(
                <button key={idx} onClick={()=>selectAnswer(question._id,idx)}
                  className={`option-btn flex items-center gap-3 ${isSelected?'option-selected':''}`}>
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all ${isSelected?'text-white shadow-glow':'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`} style={isSelected?{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}:{}}>
                    {String.fromCharCode(65+idx)}
                  </div>
                  <span className="font-medium">{opt}</span>
                  {isSelected&&<CheckCircle className="w-4 h-4 text-indigo-500 ml-auto"/>}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <button onClick={()=>navQ(-1)} disabled={currentQ===0} className="btn-secondary disabled:opacity-40"><ChevronLeft className="w-4 h-4 mr-1"/>Prev</button>
          <div className="flex gap-1 flex-wrap justify-center max-w-xs">
            {currentQuiz.questions.map((q,i)=>(
              <button key={i} onClick={()=>{sounds.navigate();setCurrentQ(i)}}
                className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${i===currentQ?'text-white shadow-glow':answers[q._id]!==undefined?'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-700':'bg-white dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-indigo-300'}`}
                style={i===currentQ?{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}:{}}>
                {i+1}
              </button>
            ))}
          </div>
          {currentQ<total-1
            ?<button onClick={()=>navQ(1)} className="btn-primary">Next <ChevronRight className="w-4 h-4 ml-1"/></button>
            :<button onClick={()=>{sounds.click();setShowConfirm(true)}} className="btn-primary"><CheckCircle className="w-4 h-4 mr-1"/>Submit</button>
          }
        </div>

        {showConfirm&&(
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
            <div className="card max-w-sm w-full anim-pop">
              <div className="flex items-center justify-between mb-4"><h3 className="font-bold text-slate-900 dark:text-white text-lg">Submit Quiz?</h3><button onClick={()=>setShowConfirm(false)} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400"><X className="w-4 h-4"/></button></div>
              {total-answered>0&&<div className="flex items-start gap-3 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl mb-4"><AlertCircle className="w-5 h-5 text-amber-500 shrink-0"/><p className="text-amber-700 dark:text-amber-300 text-sm">{total-answered} unanswered — will count as wrong.</p></div>}
              <div className="flex gap-3">
                <button onClick={()=>setShowConfirm(false)} className="btn-secondary flex-1">Keep Going</button>
                <button onClick={()=>{setShowConfirm(false);handleSubmit()}} disabled={submitting} className="btn-primary flex-1">
                  {submitting?<><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full spin-anim mr-2"/>Submitting...</>:'✅ Confirm'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
