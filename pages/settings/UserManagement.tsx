
import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Plus, Search, Filter, Eye, Edit, Trash2, Check, X } from 'lucide-react';

export const UserManagement: React.FC = () => {
  const { systemUsers, deleteSystemUser } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);

  const filteredUsers = systemUsers.filter(u => 
    u.username.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Manajemen User</h1>
           <p className="text-slate-500">Kelola pengguna sistem, hak akses dan role.</p>
        </div>
        
        <div className="flex gap-2">
           <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm transition-colors text-sm font-medium">
             <Plus className="w-4 h-4" />
             Tambah Pengguna
           </button>
           <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm transition-colors text-sm font-medium">
             <Filter className="w-4 h-4" />
             Filter
           </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
           <div className="relative max-w-sm w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Cari username..." 
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
           <div className="text-sm text-slate-500">
             Show 
             <select className="mx-2 border border-slate-300 rounded p-1">
               <option>10</option>
               <option>25</option>
               <option>50</option>
             </select>
             entries
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 w-10">
                  <input type="checkbox" className="rounded border-slate-300" />
                </th>
                <th className="px-4 py-3 text-xs font-bold text-slate-600 uppercase">Username</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-600 uppercase">Status Akun</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-600 uppercase">Posisi User</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-600 uppercase">Izin Akses</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-600 uppercase">Nomor HP</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-600 uppercase">Summary</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-600 uppercase">Terakhir Login</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-600 uppercase">Catatan</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-600 uppercase">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-center">
                    <input type="checkbox" className="rounded border-slate-300" />
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900">{user.username}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-xs font-medium border border-emerald-200">
                      <Check className="w-3 h-3" /> {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600">{user.role}</td>
                  <td className="px-4 py-3 text-sm text-slate-500 max-w-xs truncate" title={user.permissions}>
                    {user.permissions}
                  </td>
                  <td className="px-4 py-3 text-sm font-mono text-slate-600">{user.phone}</td>
                  <td className="px-4 py-3">
                    <button className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-1 rounded border border-slate-200 text-xs transition-colors">
                      <Eye className="w-3 h-3" /> Lihat Detil
                    </button>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">{user.lastLogin}</td>
                  <td className="px-4 py-3 text-xs text-slate-400 italic">{user.note || '—'}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 bg-cyan-500 text-white rounded hover:bg-cyan-600 transition-colors" title="Edit">
                        <Edit className="w-3 h-3" />
                      </button>
                      <button 
                        onClick={() => setShowDeleteModal(user.id)}
                        className="p-1.5 bg-amber-500 text-white rounded hover:bg-amber-600 transition-colors" 
                        title="Hapus"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
           <span>Showing 1 to {filteredUsers.length} of {filteredUsers.length} entries</span>
           <div className="flex gap-1">
             <button className="px-2 py-1 border rounded disabled:opacity-50" disabled>Previous</button>
             <button className="px-2 py-1 border rounded bg-blue-50 text-blue-600 border-blue-200">1</button>
             <button className="px-2 py-1 border rounded disabled:opacity-50" disabled>Next</button>
           </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
           <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                 <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <Trash2 className="w-4 h-4 text-rose-500" /> Hapus Item
                 </h3>
                 <button onClick={() => setShowDeleteModal(null)} className="text-slate-400 hover:text-slate-600">
                    <X className="w-5 h-5" />
                 </button>
              </div>
              <div className="p-6 text-center">
                 <p className="text-rose-600 font-medium text-lg mb-2">Anda yakin ingin menghapus data ini?</p>
                 <p className="text-slate-500 text-sm">Tindakan ini tidak dapat dibatalkan.</p>
              </div>
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-center gap-3">
                 <button 
                   onClick={() => {
                     deleteSystemUser(showDeleteModal);
                     setShowDeleteModal(null);
                   }}
                   className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded shadow-sm font-medium transition-colors"
                 >
                   Hapus
                 </button>
                 <span className="flex items-center text-slate-500 text-sm">Or</span>
                 <button 
                   onClick={() => setShowDeleteModal(null)}
                   className="text-blue-600 hover:underline text-sm font-medium"
                 >
                   Batal
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
