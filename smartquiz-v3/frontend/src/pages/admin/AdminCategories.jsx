import { useEffect, useState } from 'react'
import Navbar from '../../components/layout/Navbar'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { Plus, Trash2, Edit2, X, Save } from 'lucide-react'
const empty = { name:'', description:'', icon:'📚', color:'#6366f1' }
export default function AdminCategories() {
  const [cats, setCats] = useState([]); const [loading, setLoading] = useState(true); const [showModal, setShowModal] = useState(false); const [editing, setEditing] = useState(null); const [form, setForm] = useState(empty)
  const load = () => { setLoading(true); api.get('/categories').then(r=>{setCats(r.data.data);setLoading(false)}).catch(()=>setLoading(false)) }
  useEffect(()=>{load()},[])
  const openCreate = () => { setEditing(null); setForm(empty); setShowModal(true) }
  const openEdit = (c) => { setEditing(c); setForm({name:c.name,description:c.description,icon:c.icon,color:c.color}); setShowModal(true) }
  const save = async (e) => { e.preventDefault(); try{if(editing) await api.put(`/categories/${editing._id}`,form); else await api.post('/categories',form); toast.success(editing?'Updated':'Created'); setShowModal(false); load()}catch(err){toast.error(err.response?.data?.message||'Failed')} }
  const remove = async (id) => { if(!confirm('Delete?'))return; try{await api.delete(`/categories/${id}`);toast.success('Deleted');load()}catch{toast.error('Failed')} }
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <Navbar/>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8"><div><h1 className="text-3xl font-bold text-slate-900 dark:text-white">Categories</h1><p className="text-slate-500 dark:text-slate-400 mt-1">{cats.length} categories</p></div><button onClick={openCreate} className="btn-primary flex items-center gap-2"><Plus className="w-4 h-4"/>Add Category</button></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {loading?[...Array(4)].map((_,i)=><div key={i} className="h-28 shimmer rounded-2xl"/>):cats.map(c=>(
            <div key={c._id} className="card flex items-center gap-4 hover:-translate-y-0.5 transition-all">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0" style={{backgroundColor:c.color+'20',border:`2px solid ${c.color}30`}}>{c.icon}</div>
              <div className="flex-1 min-w-0"><p className="font-bold text-slate-900 dark:text-white">{c.name}</p><p className="text-slate-400 dark:text-slate-500 text-sm truncate">{c.description}</p></div>
              <div className="flex gap-2"><button onClick={()=>openEdit(c)} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 text-slate-500 dark:text-slate-400 transition-all"><Edit2 className="w-4 h-4"/></button><button onClick={()=>remove(c._id)} className="p-2 rounded-xl bg-red-50 dark:bg-red-900/20 hover:bg-red-100 text-red-500 transition-all"><Trash2 className="w-4 h-4"/></button></div>
            </div>
          ))}
        </div>
      </div>
      {showModal&&(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl w-full max-w-md p-6 shadow-lg anim-scale border border-slate-100 dark:border-slate-700">
            <div className="flex items-center justify-between mb-5"><h2 className="font-bold text-slate-900 dark:text-white text-xl">{editing?'Edit':'New'} Category</h2><button onClick={()=>setShowModal(false)} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400"><X className="w-5 h-5"/></button></div>
            <form onSubmit={save} className="space-y-4">
              <input required placeholder="Category Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="input-field"/>
              <textarea required placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className="input-field h-20 resize-none"/>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-slate-500 dark:text-slate-400 text-xs mb-1 block">Icon (emoji)</label><input placeholder="📚" value={form.icon} onChange={e=>setForm({...form,icon:e.target.value})} className="input-field text-2xl text-center"/></div>
                <div><label className="text-slate-500 dark:text-slate-400 text-xs mb-1 block">Color</label><input type="color" value={form.color} onChange={e=>setForm({...form,color:e.target.value})} className="input-field h-12 cursor-pointer p-1.5"/></div>
              </div>
              <div className="flex gap-3"><button type="button" onClick={()=>setShowModal(false)} className="btn-secondary flex-1">Cancel</button><button type="submit" className="btn-primary flex-1"><Save className="w-4 h-4 mr-2"/>{editing?'Update':'Create'}</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
