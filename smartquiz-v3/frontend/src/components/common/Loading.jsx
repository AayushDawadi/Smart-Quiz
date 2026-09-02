export default function Loading({ text = 'Loading...' }) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center transition-colors">
      <div className="text-center">
        <div className="relative w-20 h-20 mx-auto mb-4">
          <div className="absolute inset-0 rounded-full border-4 border-indigo-100 dark:border-indigo-900"></div>
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-indigo-500 spin-anim"></div>
          <div className="absolute inset-3 rounded-full flex items-center justify-center text-2xl" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}>🧠</div>
        </div>
        <p className="text-slate-500 dark:text-slate-400 font-medium">{text}</p>
      </div>
    </div>
  )
}
