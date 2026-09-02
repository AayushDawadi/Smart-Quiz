import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Brain, Zap, Trophy, BarChart3, Star, ArrowRight, CheckCircle, FlaskConical, Calculator, Landmark, Dumbbell, Cpu, Users, ChevronDown } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import ThemeToggle from '../components/common/ThemeToggle'

const features = [
  { icon:Brain,    title:'AI Recommendations', desc:'Personalized paths based on your performance.', color:'text-indigo-600 dark:text-indigo-400', bg:'soft-indigo' },
  { icon:BarChart3,title:'Smart Analytics',     desc:'Track trends, category scores, learning progress.', color:'text-cyan-600 dark:text-cyan-400', bg:'soft-cyan' },
  { icon:Trophy,   title:'Live Leaderboard',    desc:'Compete globally and climb world rankings.', color:'text-amber-600 dark:text-amber-400', bg:'soft-amber' },
  { icon:Zap,      title:'Instant Feedback',    desc:'Get explanations for every answer immediately.', color:'text-green-600 dark:text-green-400', bg:'soft-green' },
  { icon:Star,     title:'Badges & XP',         desc:'Earn achievements as you hit milestones.', color:'text-purple-600 dark:text-purple-400', bg:'soft-purple' },
  { icon:Users,    title:'Community',            desc:'Join thousands of learners worldwide.', color:'text-red-500 dark:text-red-400', bg:'soft-red' },
]
const categories = [
  { name:'Science',    icon:FlaskConical, from:'#6366f1', to:'#4f46e5', q:75 },
  { name:'Mathematics',icon:Calculator,   from:'#f59e0b', to:'#d97706', q:75 },
  { name:'History',    icon:Landmark,     from:'#ef4444', to:'#dc2626', q:75 },
  { name:'Sports',     icon:Dumbbell,     from:'#22c55e', to:'#16a34a', q:75 },
  { name:'Info Tech',  icon:Cpu,          from:'#06b6d4', to:'#0891b2', q:75 },
]
const stats = [{ v:'375+',label:'Questions',i:'📚' },{ v:'15',label:'Quizzes',i:'📝' },{ v:'5',label:'Categories',i:'🗂️' },{ v:'3',label:'Difficulty Levels',i:'⭐' }]
const howItWorks = [
  { step:'01', title:'Take Eligibility Test', desc:'Prove your basic knowledge with 5 quick questions to unlock the platform.' },
  { step:'02', title:'Choose a Quiz',         desc:'Browse 15 quizzes across 5 categories at beginner, intermediate, or advanced level.' },
  { step:'03', title:'Get AI Insights',       desc:'After every quiz our AI analyses your results and recommends what to study next.' },
  { step:'04', title:'Climb the Ranks',       desc:'Earn points, collect badges, and compete on the global leaderboard.' },
]
const faqs = [
  { q:'What is the eligibility test?',      a:'A 5-question test to ensure you have basic knowledge before accessing the platform. You need 3/5 to pass.' },
  { q:'Is SmartQuiz free?',                  a:'Yes! SmartQuiz is completely free to use with all 375 questions and full AI features.' },
  { q:'How does the AI recommendation work?',a:'After each quiz, our AI analyses your category scores and time taken to suggest your next best quiz.' },
  { q:'Can I retake quizzes?',               a:'Absolutely! You can retake any quiz as many times as you like to improve your score.' },
]

export default function HomePage() {
  const { user } = useSelector(s => s.auth)
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-200">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden text-white" style={{background:'linear-gradient(135deg,#6366f1 0%,#4f46e5 50%,#4338ca 100%)'}}>
        <div className="absolute inset-0 overflow-hidden">
          <div className="orb w-96 h-96 bg-purple-500 -top-20 -right-20" style={{opacity:0.25}}/>
          <div className="orb w-72 h-72 bg-cyan-500 bottom-0 left-0"    style={{opacity:0.15,animationDelay:'3s'}}/>
          <div className="orb w-48 h-48 bg-pink-500 top-1/3 right-1/3"  style={{opacity:0.1,animationDelay:'5s'}}/>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8 anim-up" style={{background:'rgba(255,255,255,0.15)',border:'1px solid rgba(255,255,255,0.25)'}}>
            <Zap className="w-4 h-4 text-yellow-300"/>AI-Powered Learning Platform
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight anim-up-1">
            Test Your Mind.<br/>
            <span className="text-yellow-300">Master Any Topic.</span>
          </h1>
          <p className="text-xl mb-10 max-w-2xl mx-auto anim-up-2" style={{color:'rgba(255,255,255,0.85)'}}>
            SmartQuiz adapts to your knowledge, identifies weak spots, and provides AI-powered recommendations to accelerate your learning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center anim-up-3">
            {user
              ? <Link to="/dashboard" className="bg-white text-indigo-700 font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all inline-flex items-center gap-2 justify-center">Go to Dashboard <ArrowRight className="w-5 h-5"/></Link>
              : <>
                  <Link to="/eligibility-test" className="bg-white text-indigo-700 font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all inline-flex items-center gap-2 justify-center">Take Eligibility Test <ArrowRight className="w-5 h-5"/></Link>
                  <Link to="/register"         className="font-semibold py-4 px-8 rounded-xl hover:-translate-y-0.5 transition-all inline-flex items-center gap-2 justify-center" style={{background:'rgba(255,255,255,0.15)',border:'1px solid rgba(255,255,255,0.3)'}}>Create Free Account</Link>
                </>
            }
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-20">
            {stats.map(({ v, label, i }, idx) => (
              <div key={label} className="rounded-2xl p-5 text-center anim-up" style={{background:'rgba(255,255,255,0.12)',border:'1px solid rgba(255,255,255,0.2)',animationDelay:`${0.3+idx*0.05}s`}}>
                <div className="text-3xl mb-1">{i}</div>
                <p className="text-3xl font-extrabold">{v}</p>
                <p className="text-sm mt-1" style={{color:'rgba(255,255,255,0.75)'}}>{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white/50"/>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <span className="section-label">Explore Topics</span>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">5 Expert Categories</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-xl mx-auto">From Beginner to Advanced — 25 questions per level.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {categories.map(({ name, icon:Icon, from, to, q }, i) => (
            <Link key={name} to={user?'/quizzes':'/eligibility-test'} className="card-hover text-center group p-6 anim-up" style={{animationDelay:`${i*0.05}s`}}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform duration-300" style={{background:`linear-gradient(135deg,${from},${to})`}}>
                <Icon className="w-7 h-7 text-white"/>
              </div>
              <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm mb-1">{name}</h3>
              <p className="text-slate-400 text-xs">{q} questions</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-20 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-label">How It Works</span>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Start Learning in 4 Steps</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map(({ step, title, desc }, i) => (
              <div key={step} className="card text-center anim-up" style={{animationDelay:`${i*0.1}s`}}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-extrabold text-lg" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}>
                  {step}
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <span className="section-label">Why SmartQuiz</span>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Everything You Need to Excel</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon:Icon, title, desc, color, bg }, i) => (
            <div key={title} className={`${bg} rounded-2xl p-6 hover:-translate-y-1 transition-all duration-200 anim-up`} style={{animationDelay:`${i*0.05}s`}}>
              <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                <Icon className={`w-6 h-6 ${color}`}/>
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">{title}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-20 transition-colors">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-label">FAQ</span>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map(({ q, a }, i) => (
              <div key={i} className="card anim-up" style={{animationDelay:`${i*0.05}s`}}>
                <p className="font-bold text-slate-900 dark:text-white mb-2">{q}</p>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="rounded-3xl p-12 text-center text-white relative overflow-hidden" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}>
          <div className="orb w-48 h-48 bg-white top-0 right-0 translate-x-10 -translate-y-10" style={{opacity:0.08}}/>
          <div className="relative z-10">
            <div className="text-5xl mb-5">🚀</div>
            <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
            <p className="mb-8 max-w-lg mx-auto" style={{color:'rgba(255,255,255,0.8)'}}>Begin your journey with AI-powered personalized quizzes today.</p>
            <Link to={user?'/quizzes':'/eligibility-test'} className="bg-white text-indigo-700 font-bold py-4 px-10 rounded-xl inline-flex items-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
              {user?'Browse Quizzes':'Take the Test Now'} <ArrowRight className="w-5 h-5"/>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 dark:border-slate-800 py-8 transition-colors">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center gap-2 justify-center mb-3">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}><Brain className="w-4 h-4"/></div>
            <span className="font-bold gradient-text">SmartQuiz</span>
          </div>
          <p className="text-slate-400 text-sm">© 2024 SmartQuiz. Built with MERN Stack + AI</p>
        </div>
      </footer>
    </div>
  )
}
