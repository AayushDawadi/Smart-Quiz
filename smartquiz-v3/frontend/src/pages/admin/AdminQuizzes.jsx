import { useEffect, useState } from 'react'
import Navbar from '../../components/layout/Navbar'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { Plus, Trash2, Edit2, BookOpen, X, Save } from 'lucide-react'
const empty = { title:'', category:'', difficulty:'beginner', timeLimit:15, passingScore:60, description:'' }
export default function AdminQuizzes() {
  const [quizzes,setQuizzes]=useState([]); const [categories,setCategories]=useState([]); const [questions,setQuestions]=useState([])
  const [loading,setLoading]=useState(true); const [showModal,setShowModal]=useState(false); const [editing,setEditing]=useState(null)
  const [form,setForm]=useState(empty); const [selectedQs,setSelectedQs]=useState([])
  const load = async () => { setLoading(true); try{ const [qz,cats,qs]=await Promise.all([api.get('/quizzes'),api.get('/categories'),api.get('/questions')]); setQuizzes(qz.data.data); setCategories(cats.data.data); setQuestions(qs.data.data) }catch{} setLoading(false) }
  useEffect(()=>{load()},[])
  const openCreate = () => { setEditing(null); setForm(empty); setSelectedQs([]); setShowModal(true) }
  const openEdit = (q) => { setEditing(q); setForm({title:q.title,category:q.category?._id||q.category,difficulty:q.difficulty,timeLimit:q.timeLimit,passingScore:q.passingScore,description:q.description||''}); setSelectedQs(q.questions?.map(q=>q._id||q)||[]); setShowModal(true) }
  const save = async (e) => { e.preventDefault(); try{ if(editing) await api.put(`/quizzes/${editing._id}`,{...form,questions:selectedQs}); else await api.post('/quizzes',{...form,questions:selectedQs}); toast.success(editing?'Updated':'Created'); setShowModal(false); load() }catch(err){toast.error(err.response?.data?.message||'Failed')} }
  const remove = async (id) => { if(!confirm('Delete?'))return; try{await api.delete(`/quizzes/${id}`);toast.success('Deleted');load()}catch{toast.error('Failed')} }
  const toggleQ = (qid) => setSelectedQs(prev=>prev.includes(qid)?prev.filter(id=>id!==qid):[...prev,qid])
  const filteredQs = questions.filter(q=>(!form.category||q.category?._id===form.category||q.category===form.category)&&(!form.difficulty||q.difficulty===form.difficulty))
  const diffBadge={beginner:'badge-success',intermediate:'badge-warning',advanced:'badge-danger'}
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <Navbar/>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8"><div><h1 className="text-3xl font-bold text-slate-900 dark:text-white">Quiz Management</h1><p className="text-slate-500 dark:text-slate-400 mt-1">{quizzes.length} quizzes</p></div><button onClick={openCreate} className="btn-primary flex items-center gap-2"><Plus className="w-4 h-4"/>New Quiz</button></div>
        <div className="card">
          {loading?<div className="space-y-3">{[...Array(5)].map((_,i)=><div key={i} className="h-14 shimmer rounded-xl"/>)}</div>:(
            <div className="space-y-2">
              {quizzes.map(q=>(
                <div key={q._id} className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all">
                  <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl bg-slate-100 dark:bg-slate-700">{q.category?.icon||'📚'}</div>
                    <div><p className="font-semibold text-slate-800 dark:text-white">{q.title}</p><div className="flex gap-2 mt-1"><span className="text-slate-400 text-xs">{q.category?.name}</span><span className={`badge ${diffBadge[q.difficulty]} text-xs capitalize`}>{q.difficulty}</span><span className="text-slate-400 text-xs">{q.questions?.length||0} Qs</span></div></div>
                  </div>
                  <div className="flex gap-2"><button onClick={()=>openEdit(q)} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 text-slate-500 dark:text-slate-400 transition-all"><Edit2 className="w-4 h-4"/></button><button onClick={()=>remove(q._id)} className="p-2 rounded-xl bg-red-50 dark:bg-red-900/20 hover:bg-red-100 text-red-500 transition-all"><Trash2 className="w-4 h-4"/></button></div>
                </div>
              ))}
              {quizzes.length===0&&<div className="text-center py-12"><BookOpen className="w-12 h-12 text-slate-200 dark:text-slate-700 mx-auto mb-3"/><p className="text-slate-400 dark:text-slate-500">No quizzes yet</p></div>}
            </div>
          )}
        </div>
      </div>
      {showModal&&(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 shadow-lg anim-scale border border-slate-100 dark:border-slate-700">
            <div className="flex items-center justify-between mb-5"><h2 className="font-bold text-slate-900 dark:text-white text-xl">{editing?'Edit Quiz':'Create Quiz'}</h2><button onClick={()=>setShowModal(false)} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400"><X className="w-5 h-5"/></button></div>
            <form onSubmit={save} className="space-y-4">
              <input required placeholder="Quiz Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} className="input-field"/>
              <select required value={form.category} onChange={e=>setForm({...form,category:e.target.value})} className="input-field"><option value="">Select Category</option>{categories.map(c=><option key={c._id} value={c._id}>{c.icon} {c.name}</option>)}</select>
              <select value={form.difficulty} onChange={e=>setForm({...form,difficulty:e.target.value})} className="input-field"><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-slate-500 dark:text-slate-400 text-xs mb-1 block">Time (min)</label><input type="number" value={form.timeLimit} onChange={e=>setForm({...form,timeLimit:+e.target.value})} className="input-field"/></div>
                <div><label className="text-slate-500 dark:text-slate-400 text-xs mb-1 block">Pass Score (%)</label><input type="number" value={form.passingScore} onChange={e=>setForm({...form,passingScore:+e.target.value})} className="input-field"/></div>
              </div>
              <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className="input-field h-20 resize-none"/>
              {form.category&&(<div><p className="text-slate-700 dark:text-slate-300 text-sm font-semibold mb-2">Questions ({selectedQs.length} selected)</p><div className="max-h-48 overflow-y-auto space-y-1 bg-slate-50 dark:bg-slate-900 rounded-2xl p-3">{filteredQs.map(q=><label key={q._id} className="flex items-start gap-3 cursor-pointer p-2 rounded-xl hover:bg-white dark:hover:bg-slate-700 transition-all"><input type="checkbox" checked={selectedQs.includes(q._id)} onChange={()=>toggleQ(q._id)} className="mt-0.5 accent-indigo-500"/><span className="text-slate-600 dark:text-slate-300 text-sm">{q.question}</span></label>)}{filteredQs.length===0&&<p className="text-slate-400 text-sm text-center py-4">No questions for this category/difficulty</p>}</div></div>)}
              <div className="flex gap-3"><button type="button" onClick={()=>setShowModal(false)} className="btn-secondary flex-1">Cancel</button><button type="submit" className="btn-primary flex-1"><Save className="w-4 h-4 mr-2"/>{editing?'Update':'Create'}</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
