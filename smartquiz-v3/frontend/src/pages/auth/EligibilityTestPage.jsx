import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Brain, CheckCircle, XCircle, ArrowRight, RotateCcw, ChevronRight, AlertTriangle } from 'lucide-react'
import api from '../../services/api'
import toast from 'react-hot-toast'
import ThemeToggle from '../../components/common/ThemeToggle'

const QUESTION_TIME = 20
const TOTAL = 5

function Confetti() {
  const colors = ['#6366f1','#4f46e5','#06b6d4','#22c55e','#f59e0b','#ef4444']
  const pieces = Array.from({length:50},(_,i)=>({id:i,color:colors[i%colors.length],left:Math.random()*100,delay:Math.random()*1.5,dur:2+Math.random()*2,size:6+Math.random()*8}))
  return(
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map(p=><div key={p.id} className="confetti-piece absolute" style={{left:`${p.left}%`,top:'-20px',width:p.size,height:p.size,backgroundColor:p.color,borderRadius:p.id%3===0?'50%':'3px',animationDuration:`${p.dur}s`,animationDelay:`${p.delay}s`}}/>)}
    </div>
  )
}

export default function EligibilityTestPage() {
  const navigate = useNavigate()
  const [phase,setPhase] = useState('intro')
  const [questions,setQuestions] = useState([])
  const [sessionId,setSessionId] = useState(null)
  const [currentQ,setCurrentQ] = useState(0)
  const [answers,setAnswers] = useState({})
  const [selected,setSelected] = useState(null)
  const [timeLeft,setTimeLeft] = useState(QUESTION_TIME)
  const [result,setResult] = useState(null)
  const [submitting,setSubmitting] = useState(false)
  const timerRef = useRef(null)
  const answersRef = useRef({})

  const stopTimer = () => clearInterval(timerRef.current)

  const doSubmit = useCallback(async (finalAnswers) => {
    stopTimer(); setSubmitting(true); setPhase('loading')
    try {
      const res = await api.post('/eligibility/submit', { sessionId, answers: finalAnswers })
      setResult(res.data)
      if (res.data.passed) { sessionStorage.setItem('sq_eligibility_passed','true'); sessionStorage.setItem('sq_eligibility_session',sessionId) }
      setPhase('result')
    } catch { toast.error('Submission failed.'); setPhase('intro') }
    setSubmitting(false)
  }, [sessionId])

  const goNext = useCallback((forcedAnswers) => {
    stopTimer()
    const ans = forcedAnswers || answersRef.current
    if (currentQ < TOTAL-1) {
      setTimeout(() => { setCurrentQ(q=>q+1); setSelected(null); setTimeLeft(QUESTION_TIME) }, 400)
    } else { doSubmit(ans) }
  }, [currentQ, doSubmit])

  useEffect(() => {
    if (phase!=='question') return
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => { if (prev<=1) { stopTimer(); goNext(answersRef.current); return 0 } return prev-1 })
    }, 1000)
    return () => stopTimer()
  }, [currentQ, phase, goNext])

  const startTest = async () => {
    setPhase('loading')
    try {
      const res = await api.get('/eligibility/questions')
      setQuestions(res.data.questions); setSessionId(res.data.sessionId)
      setCurrentQ(0); setAnswers({}); answersRef.current={}; setSelected(null); setTimeLeft(QUESTION_TIME); setPhase('question')
    } catch(err) { toast.error(err.response?.data?.message||'Failed to load'); setPhase('intro') }
  }

  const selectAnswer = (idx) => {
    if (selected!==null) return
    const qId = questions[currentQ]._id
    const newAnswers = {...answersRef.current,[qId]:idx}
    answersRef.current = newAnswers; setAnswers(newAnswers); setSelected(idx); goNext(newAnswers)
  }

  const retry = () => { sessionStorage.removeItem('sq_eligibility_passed'); setResult(null); setPhase('intro') }
  const C = 2*Math.PI*18
  const dashOffset = C-(timeLeft/QUESTION_TIME)*C

  if (phase==='intro') return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center px-4 transition-colors">
      <div className="absolute top-4 right-4"><ThemeToggle/></div>
      <div className="w-full max-w-lg">
        <div className="text-center mb-8 anim-up">
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-5 text-4xl shadow-glow" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}>🧠</div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Eligibility Test</h1>
          <p className="text-slate-500 dark:text-slate-400">Prove basic knowledge to unlock SmartQuiz</p>
        </div>
        <div className="card anim-up-1">
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[['📝','5','Questions'],['⏱️','20s','Per Question'],['🎯','3/5','To Pass']].map(([e,v,l])=>(
              <div key={l} className="text-center p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800">
                <div className="text-2xl mb-1">{e}</div><p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{v}</p><p className="text-xs text-slate-500 dark:text-slate-400">{l}</p>
              </div>
            ))}
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 mb-6">
            <div className="flex gap-2"><AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5"/>
              <div className="text-sm text-amber-700 dark:text-amber-300">
                <p className="font-semibold mb-1">Instructions</p>
                <ul className="space-y-1"><li>• One beginner question from each category</li><li>• Timer auto-advances if you don't answer</li><li>• Score at least 3/5 to unlock login</li></ul>
              </div>
            </div>
          </div>
          <button onClick={startTest} className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-base">Start Test <ArrowRight className="w-5 h-5"/></button>
          <p className="text-center text-slate-400 dark:text-slate-500 text-sm mt-4">Already registered? <button onClick={()=>{sessionStorage.setItem('sq_eligibility_passed','true');navigate('/login')}} className="text-indigo-600 dark:text-indigo-400 font-medium hover:text-indigo-700">Skip to login</button></p>
        </div>
      </div>
    </div>
  )

  if (phase==='loading') return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center transition-colors">
      <div className="text-center"><div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}><div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full spin-anim"/></div><p className="text-slate-500 dark:text-slate-400 font-medium">{submitting?'Evaluating answers...':'Preparing test...'}</p></div>
    </div>
  )

  if (phase==='result'&&result) return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center px-4 transition-colors">
      {result.passed&&<Confetti/>}
      <div className="absolute top-4 right-4"><ThemeToggle/></div>
      <div className="w-full max-w-lg">
        <div className={`card text-center mb-5 border-2 ${result.passed?'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10':'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/10'}`} style={{animation:'pop 0.5s cubic-bezier(0.34,1.56,0.64,1) both'}}>
          <div className="text-6xl mb-3">{result.passed?'🎉':'😔'}</div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{result.passed?'You Passed!':'Not Quite!'}</h2>
          <p className={`text-5xl font-extrabold mb-2 ${result.passed?'text-green-600 dark:text-green-400':'text-red-500'}`}>{result.score}/{result.total}</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">{result.message}</p>
          {result.passed
            ?<Link to="/login" className="btn-primary w-full flex items-center justify-center gap-2 mb-3"><CheckCircle className="w-5 h-5"/>Proceed to Login</Link>
            :<button onClick={retry} className="btn-primary w-full flex items-center justify-center gap-2 mb-3"><RotateCcw className="w-5 h-5"/>Try Again</button>
          }
          <Link to="/" className="text-slate-400 dark:text-slate-500 text-sm hover:text-slate-600 dark:hover:text-slate-300">← Back to Home</Link>
        </div>
        <div className="card anim-up-1">
          <h3 className="font-bold text-slate-800 dark:text-white mb-4">📋 Answer Review</h3>
          <div className="space-y-3">
            {result.review?.map((q,i)=>(
              <div key={i} className={`p-3 rounded-xl border ${q.isCorrect?'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800':'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800'}`}>
                <div className="flex items-start gap-2 mb-2">{q.isCorrect?<CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5"/>:<XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5"/>}<p className="text-sm font-medium text-slate-800 dark:text-slate-200">{q.question}</p></div>
                <p className="text-xs ml-6 text-green-700 dark:text-green-400 font-semibold">✓ {q.options[q.correctAnswer]}</p>
                {!q.isCorrect&&q.selectedOption>=0&&<p className="text-xs ml-6 text-red-500">✗ You chose: {q.options[q.selectedOption]}</p>}
                {q.explanation&&<p className="text-xs ml-6 text-slate-500 dark:text-slate-400 mt-1 italic">{q.explanation}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  const q = questions[currentQ]
  if (!q) return null

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center px-4 transition-colors">
      <div className="absolute top-4 right-4"><ThemeToggle/></div>
      <div className="w-full max-w-xl">
        <div className="card mb-4">
          <div className="flex items-center justify-between mb-3">
            <div><span className="section-label">Eligibility Test</span><p className="font-bold text-slate-900 dark:text-white">Question {currentQ+1} <span className="text-slate-400 font-normal">of {TOTAL}</span></p></div>
            <div className={`flex items-center gap-2 px-3 py-2 rounded-xl font-bold ${timeLeft<=5?'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400':'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'}`}>
              <svg className="w-10 h-10" style={{transform:'rotate(-90deg)'}} viewBox="0 0 44 44">
                <circle cx="22" cy="22" r="18" fill="none" stroke={timeLeft<=5?'#fee2e2':'#eef2ff'} strokeWidth="3" className="dark:stroke-slate-800"/>
                <circle cx="22" cy="22" r="18" fill="none" stroke={timeLeft<=5?'#ef4444':'#6366f1'} strokeWidth="3" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={dashOffset} style={{transition:'stroke-dashoffset 1s linear'}}/>
              </svg>
              <span className="text-lg">{timeLeft}</span>
            </div>
          </div>
          <div className="progress-bar"><div className="progress-fill" style={{width:`${(currentQ/TOTAL)*100}%`}}/></div>
          <div className="flex gap-1.5 mt-3">
            {questions.map((_,i)=><div key={i} className={`h-2 flex-1 rounded-full transition-all duration-300 ${i<currentQ?'bg-green-400 dark:bg-green-500':i===currentQ?'bg-indigo-500':'bg-slate-200 dark:bg-slate-700'}`}/>)}
          </div>
        </div>
        <div className="card mb-4 anim-scale" key={currentQ}>
          <div className="flex items-center gap-2 mb-4"><span className="badge badge-primary">{q.category?.name||'General'}</span><span className="badge badge-success">Beginner</span></div>
          <p className="text-slate-900 dark:text-white text-lg font-semibold leading-relaxed mb-6">{q.question}</p>
          <div className="space-y-3">
            {q.options.map((opt,idx)=>(
              <button key={idx} onClick={()=>selectAnswer(idx)} disabled={selected!==null}
                className={`option-btn flex items-center gap-3 ${selected===idx?'option-selected':''}`}>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all ${selected===idx?'text-white shadow-glow':'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`} style={selected===idx?{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}:{}}>
                  {String.fromCharCode(65+idx)}
                </div>
                <span>{opt}</span>
                {selected===idx&&<CheckCircle className="w-4 h-4 text-indigo-500 ml-auto"/>}
              </button>
            ))}
          </div>
        </div>
        {selected===null&&<div className="text-center"><button onClick={()=>goNext(answersRef.current)} className="text-slate-400 dark:text-slate-500 text-sm hover:text-slate-600 dark:hover:text-slate-300 flex items-center gap-1 mx-auto">Skip <ChevronRight className="w-4 h-4"/></button></div>}
      </div>
    </div>
  )
}
