import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchLeaderboard } from '../../redux/slices/resultSlice'
import Navbar from '../../components/layout/Navbar'
import { Trophy } from 'lucide-react'
export default function LeaderboardPage() {
  const dispatch = useDispatch()
  const { leaderboard, loading } = useSelector(s => s.result)
  const { user } = useSelector(s => s.auth)
  useEffect(() => { dispatch(fetchLeaderboard()) }, [dispatch])
  const medals = ['🥇','🥈','🥉']
  const myRank = leaderboard.findIndex(e=>e.user?._id===user?._id)+1
  const myEntry = leaderboard.find(e=>e.user?._id===user?._id)
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <Navbar/>
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="text-center mb-8"><h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-1">🏆 Leaderboard</h1><p className="text-slate-500 dark:text-slate-400">Top performers across all quizzes</p></div>
        {leaderboard.length>=3&&(
          <div className="card mb-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border-indigo-100 dark:border-indigo-800">
            <div className="flex items-end justify-center gap-6 pt-4">
              {[1,0,2].map(idx=>{
                const e=leaderboard[idx];if(!e)return null
                const rank=idx===1?1:idx===0?2:3
                const h=rank===1?'h-28':rank===2?'h-20':'h-16'
                const bg=rank===1?'from-yellow-400 to-amber-500':rank===2?'from-slate-400 to-slate-500':'from-amber-600 to-amber-700'
                return(
                  <div key={idx} className="flex flex-col items-center gap-2">
                    <span className="text-3xl">{medals[rank-1]}</span>
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-glow" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}>{e.user?.fullName?.[0]?.toUpperCase()||'?'}</div>
                    <p className="text-slate-800 dark:text-white font-semibold text-sm max-w-[80px] truncate text-center">{e.user?.fullName?.split(' ')[0]||'User'}</p>
                    <p className="text-indigo-600 dark:text-indigo-400 text-xs font-bold">{e.totalScore}pts</p>
                    <div className={`${idx===1?'w-28':'w-20'} ${h} bg-gradient-to-t ${bg} rounded-t-2xl flex items-center justify-center font-extrabold text-2xl text-white shadow-md`}>{rank}</div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
        {myEntry&&myRank>0&&(
          <div className="card mb-4 border-2 border-indigo-200 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-glow" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}>{user?.fullName?.[0]?.toUpperCase()}</div>
              <div><p className="font-bold text-slate-900 dark:text-white">Your Position</p><p className="text-slate-500 dark:text-slate-400 text-sm">Rank #{myRank}</p></div>
            </div>
            <div className="text-right"><p className="text-indigo-600 dark:text-indigo-400 font-bold text-xl">{myEntry.totalScore}</p><p className="text-slate-400 text-xs">points</p></div>
          </div>
        )}
        <div className="card">
          <h2 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2"><Trophy className="w-5 h-5 text-amber-500"/>Rankings</h2>
          {loading?<div className="space-y-2">{[...Array(8)].map((_,i)=><div key={i} className="h-14 shimmer"/>)}</div>:(
            <div className="space-y-2">
              {leaderboard.map((e,i)=>{
                const rank=i+1;const isMe=e.user?._id===user?._id
                return(
                  <div key={e._id||i} className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${isMe?'bg-indigo-50 dark:bg-indigo-900/20 border-2 border-indigo-200 dark:border-indigo-700':'hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
                    <div className="w-8 text-center font-bold text-slate-500 dark:text-slate-400">{rank<=3?medals[rank-1]:`#${rank}`}</div>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 shadow-glow" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}>{e.user?.fullName?.[0]?.toUpperCase()||'?'}</div>
                    <div className="flex-1 min-w-0">
                      <p className={`font-semibold truncate ${isMe?'text-indigo-700 dark:text-indigo-300':'text-slate-800 dark:text-slate-200'}`}>{e.user?.fullName||'Anonymous'}{isMe&&<span className="text-xs font-normal text-indigo-400 ml-1">(You)</span>}</p>
                      <p className="text-slate-400 text-xs">{e.totalQuizzes} quizzes • {e.averageScore}% avg</p>
                    </div>
                    <div className="text-right"><p className="font-bold text-slate-900 dark:text-white text-lg">{e.totalScore}</p><p className="text-slate-400 text-xs">pts</p></div>
                    {e.user?.badges?.[0]&&<span className="text-xl">{e.user.badges[0].icon}</span>}
                  </div>
                )
              })}
              {leaderboard.length===0&&<div className="text-center py-12"><Trophy className="w-12 h-12 text-slate-200 dark:text-slate-700 mx-auto mb-3"/><p className="text-slate-400 dark:text-slate-500">No rankings yet. Be the first!</p></div>}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
