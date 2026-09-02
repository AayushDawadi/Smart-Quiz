import { useEffect, useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchResult } from '../../redux/slices/resultSlice'
import Navbar from '../../components/layout/Navbar'
import Loading from '../../components/common/Loading'
import { CheckCircle, XCircle, Clock, ArrowRight, RotateCcw, ChevronDown, ChevronUp, Trophy, Share2 } from 'lucide-react'
import { sounds } from '../../utils/sounds'
import toast from 'react-hot-toast'

function Confetti() {
  const colors = ['#6366f1','#4f46e5','#06b6d4','#22c55e','#f59e0b','#ef4444','#ec4899']
  const pieces = Array.from({length:50},(_,i)=>({id:i,color:colors[i%colors.length],left:Math.random()*100,delay:Math.random()*1.5,dur:2+Math.random()*2,size:6+Math.random()*8}))
  return(
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map(p=><div key={p.id} className="confetti-piece absolute" style={{left:`${p.left}%`,top:'-20px',width:p.size,height:p.size,backgroundColor:p.color,borderRadius:p.id%3===0?'50%':'3px',animationDuration:`${p.dur}s`,animationDelay:`${p.delay}s`}}/>)}
    </div>
  )
}

export default function ResultPage() {
  const { id } = useParams(); const dispatch = useDispatch()
  const { currentResult: result, loading } = useSelector(s => s.result)
  const [showReview, setShowReview] = useState(false)
  const soundPlayed = useRef(false)

  useEffect(() => { dispatch(fetchResult(id)) }, [id, dispatch])
  useEffect(() => {
    if (result && !soundPlayed.current) { soundPlayed.current=true; setTimeout(()=>result.passed?sounds.victory():sounds.fail(),600) }
  }, [result])

  if (loading||!result) return <Loading text="Loading result..."/>

  const { percentage, correctAnswers, wrongAnswers, timeTaken, passed, quiz, answers } = result
  const questions = quiz?.questions||[]
  const mins = Math.floor(timeTaken/60); const secs = timeTaken%60
  const grade = percentage>=90?{l:'A+',c:'text-green-600 dark:text-green-400'}:percentage>=80?{l:'A',c:'text-green-600 dark:text-green-400'}:percentage>=70?{l:'B',c:'text-blue-600 dark:text-blue-400'}:percentage>=60?{l:'C',c:'text-amber-500'}:{l:'F',c:'text-red-500'}
  const C = 2*Math.PI*54
  const shareResult = () => { navigator.clipboard?.writeText(`I scored ${percentage}% on "${quiz?.title}" in SmartQuiz! 🎯`); toast.success('Result copied to clipboard!') }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      {passed&&<Confetti/>}<Navbar/>
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-5">
        <div className={`card text-center border-2 ${passed?'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10':'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/10'}`} style={{animation:'pop 0.5s cubic-bezier(0.34,1.56,0.64,1) both'}}>
          <div className="text-6xl mb-3">{passed?'🎉':'📖'}</div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{passed?'Congratulations!':'Keep Practicing!'}</h1>
          <p className="text-slate-500 dark:text-slate-400 mb-5">{quiz?.title}</p>
          <div className="relative w-36 h-36 mx-auto mb-5">
            <svg className="w-36 h-36" style={{transform:'rotate(-90deg)'}} viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" fill="none" stroke="#e2e8f0" strokeWidth="8" className="dark:stroke-slate-700"/>
              <circle cx="60" cy="60" r="54" fill="none" stroke={passed?'#22c55e':'#ef4444'} strokeWidth="8" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C-(percentage/100)*C} style={{transition:'stroke-dashoffset 1s ease'}}/>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-4xl font-extrabold ${grade.c}`}>{percentage}%</span>
              <span className={`text-xl font-bold ${grade.c}`}>{grade.l}</span>
            </div>
          </div>
          <div className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm ${passed?'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300':'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'}`}>
            {passed?<><CheckCircle className="w-4 h-4"/>PASSED — Well done!</>:<><XCircle className="w-4 h-4"/>FAILED — Don't give up!</>}
          </div>
          <button onClick={shareResult} className="mt-4 btn-ghost text-sm mx-auto"><Share2 className="w-4 h-4 mr-1"/>Share Result</button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[{l:'Correct',v:correctAnswers,icon:CheckCircle,c:'text-green-600 dark:text-green-400',bg:'soft-green'},{l:'Wrong',v:wrongAnswers,icon:XCircle,c:'text-red-500',bg:'soft-red'},{l:'Score',v:`${result.score}pts`,icon:Trophy,c:'text-amber-600 dark:text-amber-400',bg:'soft-amber'},{l:'Time',v:`${mins}m ${secs}s`,icon:Clock,c:'text-indigo-600 dark:text-indigo-400',bg:'soft-indigo'}].map(({l,v,icon:Icon,c,bg})=>(
            <div key={l} className={`${bg} rounded-2xl p-4 text-center`}>
              <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-sm"><Icon className={`w-5 h-5 ${c}`}/></div>
              <p className="text-xl font-bold text-slate-900 dark:text-white">{v}</p>
              <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">{l}</p>
            </div>
          ))}
        </div>

        {questions.length>0&&(
          <div className="card">
            <button onClick={()=>setShowReview(!showReview)} className="w-full flex items-center justify-between text-slate-900 dark:text-white font-bold text-lg py-1">
              <span>📋 Answer Review</span>{showReview?<ChevronUp className="w-5 h-5 text-slate-400"/>:<ChevronDown className="w-5 h-5 text-slate-400"/>}
            </button>
            {showReview&&(
              <div className="mt-5 space-y-3">
                {questions.map((q,i)=>{
                  const ans=answers?.find(a=>a.questionId?.toString()===q._id?.toString()); const isCorrect=ans?.isCorrect
                  return(
                    <div key={q._id} className={`p-4 rounded-2xl border-2 ${isCorrect?'border-green-100 dark:border-green-800 bg-green-50 dark:bg-green-900/10':'border-red-100 dark:border-red-800 bg-red-50 dark:bg-red-900/10'}`}>
                      <div className="flex items-start gap-3 mb-3">
                        {isCorrect?<CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5"/>:<XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5"/>}
                        <p className="text-slate-800 dark:text-slate-200 font-semibold text-sm">{i+1}. {q.question}</p>
                      </div>
                      <div className="ml-8 space-y-1.5">
                        {q.options?.map((opt,idx)=>(
                          <div key={idx} className={`text-sm px-3 py-1.5 rounded-xl ${idx===q.correctAnswer?'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 font-semibold':idx===ans?.selectedOption&&!isCorrect?'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400':'text-slate-500 dark:text-slate-400'}`}>
                            {idx===q.correctAnswer?'✓ ':idx===ans?.selectedOption&&!isCorrect?'✗ ':''}{opt}
                          </div>
                        ))}
                        {q.explanation&&<div className="mt-2 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-xl"><p className="text-blue-700 dark:text-blue-300 text-xs leading-relaxed"><span className="font-bold">💡 </span>{q.explanation}</p></div>}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/quizzes" className="btn-secondary flex items-center justify-center gap-2 flex-1"><RotateCcw className="w-4 h-4"/>Try Another Quiz</Link>
          <Link to="/dashboard" className="btn-primary flex items-center justify-center gap-2 flex-1">Dashboard <ArrowRight className="w-4 h-4"/></Link>
        </div>
      </div>
    </div>
  )
}
