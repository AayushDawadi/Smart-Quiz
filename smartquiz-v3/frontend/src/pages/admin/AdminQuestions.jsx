import { useEffect, useState } from 'react'
import Navbar from '../../components/layout/Navbar'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { Plus, Trash2, Edit2, X, Save, HelpCircle, Search } from 'lucide-react'
const empty = { category:'', difficulty:'beginner', question:'', options:['','','',''], correctAnswer:0, explanation:'' }
export default function AdminQuestions() {
  const [questions,setQuestions]=useState([]); const [categories,setCategories]=useState([]); const [loading,setLoading]=useState(true)
  const [showModal,setShowModal]=useState(false); const [editing,setEditing]=useState(null); const [form,setForm]=useState(empty)
  const [filter,setFilter]=useState({category:'',difficulty:''}); const [search,setSearch]=useState('')
  const load = async () => { setLoading(true); try{const [qs,cats]=await Promise.all([api.get('/questions'),api.get('/categories')]);setQuestions(qs.data.data);setCategories(cats.data.data)}catch{} setLoading(false) }
  useEffect(()=>{load()},[])
  const openCreate = () => { setEditing(null); setForm(empty); setShowModal(true) }
  const openEdit = (q) => { setEditing(q); setForm({category:q.category?._id||q.category,difficulty:q.difficulty,question:q.question,options:[...q.options],correctAnswer:q.correctAnswer,explanation:q.explanation}); setShowModal(true) }
  const save = async (e) => { e.preventDefault(); try{if(editing) await api.put(`/questions/${editing._id}`,form); else await api.post('/questions',form); toast.success(editing?'Updated':'Created'); setShowModal(false); load()}catch(err){toast.error(err.response?.data?.message||'Failed')} }
  const remove = async (id) => { if(!confirm('Delete?'))return; try{await api.delete(`/questions/${id}`);toast.success('Deleted');load()}catch{toast.error('Failed')} }
  const filtered = questions.filter(q=>(!filter.category||(q.category?._id===filter.category||q.category===filter.category))&&(!filter.difficulty||q.difficulty===filter.difficulty)&&(!search||q.question.toLowerCase().includes(search.toLowerCase())))
  const diffColor={beginner:'badge-success',intermediate:'badge-warning',advanced:'badge-danger'}
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <Navbar/>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8"><div><h1 className="text-3xl font-bold text-slate-900 dark:text-white">Question Bank</h1><p className="text-slate-500 dark:text-slate-400 mt-1">{questions.length} total questions</p></div><button onClick={openCreate} className="btn-primary flex items-center gap-2"><Plus className="w-4 h-4"/>Add Question</button></div>
        <div className="card mb-5 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1"><Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400"/><input type="text" placeholder="Search questions..." value={search} onChange={e=>setSearch(e.target.value)} className="input-field pl-11"/></div>
          <select value={filter.category} onChange={e=>setFilter({...filter,category:e.target.value})} className="input-field sm:w-44"><option value="">All Categories</option>{categories.map(c=><option key={c._id} value={c._id}>{c.icon} {c.name}</option>)}</select>
          <select value={filter.difficulty} onChange={e=>setFilter({...filter,difficulty:e.target.value})} className="input-field sm:w-40"><option value="">All Levels</option><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select>
          <span className="flex items-center text-slate-400 text-sm whitespace-nowrap">{filtered.length} results</span>
        </div>
        <div className="card">
          {loading?<div className="space-y-3">{[...Array(6)].map((_,i)=><div key={i} className="h-14 shimmer rounded-xl"/>)}</div>:(
            <div className="space-y-2">
              {filtered.map(q=>(
                <div key={q._id} className="flex items-start gap-4 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all">
                  <div className="flex-1 min-w-0"><p className="text-slate-800 dark:text-slate-200 font-medium text-sm truncate">{q.question}</p><div className="flex gap-2 mt-1.5 flex-wrap"><span className="text-slate-400 dark:text-slate-500 text-xs">{q.category?.name}</span><span className={`badge ${diffColor[q.difficulty]} text-xs capitalize`}>{q.difficulty}</span><span className="text-green-600 dark:text-green-400 text-xs font-medium">✓ {q.options?.[q.correctAnswer]}</span></div></div>
                  <div className="flex gap-2 flex-shrink-0"><button onClick={()=>openEdit(q)} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 text-slate-500 dark:text-slate-400 transition-all"><Edit2 className="w-4 h-4"/></button><button onClick={()=>remove(q._id)} className="p-2 rounded-xl bg-red-50 dark:bg-red-900/20 hover:bg-red-100 text-red-500 transition-all"><Trash2 className="w-4 h-4"/></button></div>
                </div>
              ))}
              {filtered.length===0&&<div className="text-center py-12"><HelpCircle className="w-12 h-12 text-slate-200 dark:text-slate-700 mx-auto mb-3"/><p className="text-slate-400 dark:text-slate-500">No questions found</p></div>}
            </div>
          )}
        </div>
      </div>
      {showModal&&(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 shadow-lg anim-scale border border-slate-100 dark:border-slate-700">
            <div className="flex items-center justify-between mb-5"><h2 className="font-bold text-slate-900 dark:text-white text-xl">{editing?'Edit':'New'} Question</h2><button onClick={()=>setShowModal(false)} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400"><X className="w-5 h-5"/></button></div>
            <form onSubmit={save} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <select required value={form.category} onChange={e=>setForm({...form,category:e.target.value})} className="input-field"><option value="">Category</option>{categories.map(c=><option key={c._id} value={c._id}>{c.name}</option>)}</select>
                <select value={form.difficulty} onChange={e=>setForm({...form,difficulty:e.target.value})} className="input-field"><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select>
              </div>
              <textarea required placeholder="Question text..." value={form.question} onChange={e=>setForm({...form,question:e.target.value})} className="input-field h-24 resize-none"/>
              <div className="space-y-2">
                <p className="text-slate-600 dark:text-slate-300 text-sm font-semibold">Options <span className="text-slate-400 font-normal">(radio = correct answer)</span></p>
                {form.options.map((opt,i)=>(
                  <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${form.correctAnswer===i?'border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-900/20':'border-slate-100 dark:border-slate-700'}`}>
                    <input type="radio" name="correct" checked={form.correctAnswer===i} onChange={()=>setForm({...form,correctAnswer:i})} className="w-4 h-4 accent-green-500 flex-shrink-0"/>
                    <input required placeholder={`Option ${i+1}`} value={opt} onChange={e=>{const ops=[...form.options];ops[i]=e.target.value;setForm({...form,options:ops})}} className="flex-1 outline-none text-sm text-slate-700 dark:text-slate-300 bg-transparent"/>
                    {form.correctAnswer===i&&<span className="text-green-500 text-xs font-bold">✓ CORRECT</span>}
                  </div>
                ))}
              </div>
              <textarea required placeholder="Explanation for the correct answer..." value={form.explanation} onChange={e=>setForm({...form,explanation:e.target.value})} className="input-field h-20 resize-none"/>
              <div className="flex gap-3"><button type="button" onClick={()=>setShowModal(false)} className="btn-secondary flex-1">Cancel</button><button type="submit" className="btn-primary flex-1"><Save className="w-4 h-4 mr-2"/>{editing?'Update':'Create'}</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
