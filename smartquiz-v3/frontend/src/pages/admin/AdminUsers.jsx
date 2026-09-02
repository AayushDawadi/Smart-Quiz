import { useEffect, useState } from 'react'
import Navbar from '../../components/layout/Navbar'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { Search, UserCheck, UserX, Trash2, Users } from 'lucide-react'
export default function AdminUsers() {
  const [users, setUsers] = useState([]); const [loading, setLoading] = useState(true); const [search, setSearch] = useState('')
  const load = () => { setLoading(true); api.get('/admin/users').then(r=>{setUsers(r.data.data);setLoading(false)}).catch(()=>setLoading(false)) }
  useEffect(()=>{load()},[])
  const toggle = async (id) => { try{await api.patch(`/admin/users/${id}/toggle`);toast.success('Updated');load()}catch{toast.error('Failed')} }
  const remove = async (id) => { if(!confirm('Delete?'))return; try{await api.delete(`/admin/users/${id}`);toast.success('Deleted');load()}catch{toast.error('Failed')} }
  const filtered = users.filter(u=>u.fullName.toLowerCase().includes(search.toLowerCase())||u.email.toLowerCase().includes(search.toLowerCase()))
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <Navbar/>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8"><div><h1 className="text-3xl font-bold text-slate-900 dark:text-white">User Management</h1><p className="text-slate-500 dark:text-slate-400 mt-1">{users.length} users</p></div></div>
        <div className="card mb-5"><div className="relative"><Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400"/><input type="text" placeholder="Search by name or email..." value={search} onChange={e=>setSearch(e.target.value)} className="input-field pl-11"/></div></div>
        <div className="card">
          {loading?<div className="space-y-3">{[...Array(5)].map((_,i)=><div key={i} className="h-14 shimmer rounded-xl"/>)}</div>:(
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-slate-100 dark:border-slate-700">{['User','Email','Badges','Joined','Status','Actions'].map(h=><th key={h} className="text-left py-3 text-slate-400 dark:text-slate-500 font-medium text-xs uppercase tracking-wide">{h}</th>)}</tr></thead>
                <tbody>{filtered.map(u=>(
                  <tr key={u._id} className="border-b border-slate-50 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all">
                    <td className="py-3"><div className="flex items-center gap-3"><div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-glow" style={{background:'linear-gradient(135deg,#6366f1,#4f46e5)'}}>{u.fullName[0]?.toUpperCase()}</div><span className="font-semibold text-slate-800 dark:text-slate-200">{u.fullName}</span></div></td>
                    <td className="py-3 text-slate-500 dark:text-slate-400">{u.email}</td>
                    <td className="py-3 text-slate-500 dark:text-slate-400">{u.badges?.length||0}</td>
                    <td className="py-3 text-slate-400 dark:text-slate-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td className="py-3"><span className={`badge ${u.isActive?'badge-success':'badge-danger'}`}>{u.isActive?'Active':'Inactive'}</span></td>
                    <td className="py-3"><div className="flex gap-2"><button onClick={()=>toggle(u._id)} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 text-slate-500 dark:text-slate-400 transition-all">{u.isActive?<UserX className="w-4 h-4"/>:<UserCheck className="w-4 h-4"/>}</button><button onClick={()=>remove(u._id)} className="p-2 rounded-xl bg-red-50 dark:bg-red-900/20 hover:bg-red-100 text-red-500 transition-all"><Trash2 className="w-4 h-4"/></button></div></td>
                  </tr>
                ))}</tbody>
              </table>
              {filtered.length===0&&<div className="text-center py-12"><Users className="w-12 h-12 text-slate-200 dark:text-slate-700 mx-auto mb-3"/><p className="text-slate-400 dark:text-slate-500">No users found</p></div>}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
