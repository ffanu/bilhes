import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Package } from '../types';
import { 
  Search, Plus, Filter, Edit, Trash2, 
  ArrowUpCircle, ArrowDownCircle, Users, 
  Clock, Globe, Shield, Wifi, Network, Activity,
  X, Save, AlertCircle
} from 'lucide-react';

interface PackagesProps {
  view: 'bandwidth' | 'hotspot' | 'ppp';
}

export const Packages: React.FC<PackagesProps> = ({ view }) => {
  const { packages, deletePackage, updatePackage } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [editingPkg, setEditingPkg] = useState<Package | null>(null);
  const [packageToDelete, setPackageToDelete] = useState<Package | null>(null);

  const filteredPackages = packages.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = () => {
    if (packageToDelete) {
      deletePackage(packageToDelete.id);
      setPackageToDelete(null);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPkg) return;

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const updatedPackage: Package = {
      ...editingPkg,
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      price: Number(formData.get('price')),
      speedUp: Number(formData.get('speedUp')),
      speedDown: Number(formData.get('speedDown')),
    };

    updatePackage(updatedPackage);
    setEditingPkg(null);
  };

  const getTitle = () => {
    switch (view) {
      case 'bandwidth': return 'Profil Bandwidth';
      case 'hotspot': return 'Profil Hotspot';
      case 'ppp': return 'Profil PPP';
      default: return 'Manajemen Paket';
    }
  };

  const getDescription = () => {
    switch (view) {
      case 'bandwidth': return 'Kelola limitasi kecepatan upload dan download (Queue)';
      case 'hotspot': return 'Kelola profil pengguna Hotspot, limitasi sesi dan user';
      case 'ppp': return 'Kelola profil PPPoE, IP Pool, dan DNS';
      default: return '';
    }
  };

  const formatSpeed = (mbps: number) => {
    return mbps >= 1 ? `${mbps} Mbps` : `${mbps * 1000} Kbps`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{getTitle()}</h1>
          <p className="text-slate-500">{getDescription()}</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm transition-colors">
          <Plus className="w-4 h-4" />
          <span>Tambah Profil</span>
        </button>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Cari profil..." 
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
             <button className="px-4 py-2 border border-slate-200 rounded-lg flex items-center gap-2 text-slate-600 hover:bg-slate-50">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Nama Profil</th>
                
                {view === 'bandwidth' && (
                  <>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Rate Limit (RX/TX)</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Burst Rate</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Priority</th>
                  </>
                )}

                {view === 'hotspot' && (
                  <>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Shared Users</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Rate Limit</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Session Timeout</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Harga</th>
                  </>
                )}

                {view === 'ppp' && (
                  <>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Local Address</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Remote Address</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Rate Limit</th>
                     <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">DNS Server</th>
                  </>
                )}

                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPackages.map((pkg) => (
                <tr key={pkg.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        view === 'bandwidth' ? 'bg-orange-100 text-orange-600' :
                        view === 'hotspot' ? 'bg-rose-100 text-rose-600' :
                        'bg-blue-100 text-blue-600'
                      }`}>
                        {view === 'bandwidth' && <Activity className="w-5 h-5" />}
                        {view === 'hotspot' && <Wifi className="w-5 h-5" />}
                        {view === 'ppp' && <Network className="w-5 h-5" />}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">{pkg.name}</div>
                        <div className="text-xs text-slate-500">{pkg.description || 'No description'}</div>
                      </div>
                    </div>
                  </td>

                  {view === 'bandwidth' && (
                    <>
                      <td className="px-6 py-4">
                         <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                                <ArrowDownCircle className="w-3.5 h-3.5" />
                                {formatSpeed(pkg.speedDown)}
                            </div>
                            <div className="flex items-center gap-1 text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                                <ArrowUpCircle className="w-3.5 h-3.5" />
                                {formatSpeed(pkg.speedUp)}
                            </div>
                         </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500 font-mono">0/0</td>
                      <td className="px-6 py-4 text-sm text-slate-500">8 (Default)</td>
                    </>
                  )}

                  {view === 'hotspot' && (
                    <>
                      <td className="px-6 py-4">
                         <div className="flex items-center gap-1 text-slate-600">
                            <Users className="w-4 h-4" />
                            <span className="text-sm">1 User</span>
                         </div>
                      </td>
                       <td className="px-6 py-4 text-sm text-slate-900 font-medium">
                        {formatSpeed(pkg.speedUp)}/{formatSpeed(pkg.speedDown)}
                      </td>
                      <td className="px-6 py-4">
                         <div className="flex items-center gap-1 text-slate-600">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm">30 Days</span>
                         </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-slate-900">
                        Rp {pkg.price.toLocaleString()}
                      </td>
                    </>
                  )}

                  {view === 'ppp' && (
                    <>
                       <td className="px-6 py-4 text-sm text-slate-600 font-mono">10.10.10.1</td>
                       <td className="px-6 py-4 text-sm text-slate-600 font-mono">pool_ppp_01</td>
                       <td className="px-6 py-4 text-sm text-slate-900 font-medium">
                        {formatSpeed(pkg.speedUp)}/{formatSpeed(pkg.speedDown)}
                      </td>
                       <td className="px-6 py-4">
                         <div className="flex items-center gap-1 text-slate-600">
                            <Globe className="w-4 h-4" />
                            <span className="text-sm font-mono">8.8.8.8</span>
                         </div>
                      </td>
                    </>
                  )}

                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => setEditingPkg(pkg)}
                        className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-blue-600 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setPackageToDelete(pkg)}
                        className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-rose-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination mock */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Menampilkan {filteredPackages.length} data</span>
          <div className="flex gap-1">
             <button className="px-3 py-1 border rounded hover:bg-slate-50">Previous</button>
             <button className="px-3 py-1 border rounded bg-blue-50 text-blue-600 border-blue-100">1</button>
             <button className="px-3 py-1 border rounded hover:bg-slate-50">Next</button>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {editingPkg && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <form onSubmit={handleSave}>
              {/* Modal Header */}
              <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    view === 'bandwidth' ? 'bg-orange-100 text-orange-600' :
                    view === 'hotspot' ? 'bg-rose-100 text-rose-600' :
                    'bg-blue-100 text-blue-600'
                  }`}>
                    {view === 'bandwidth' && <Activity className="w-5 h-5" />}
                    {view === 'hotspot' && <Wifi className="w-5 h-5" />}
                    {view === 'ppp' && <Network className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Edit Profil {view === 'bandwidth' ? 'Bandwidth' : view === 'hotspot' ? 'Hotspot' : 'PPP'}</h3>
                    <p className="text-xs text-slate-500">Ubah detail dan konfigurasi paket.</p>
                  </div>
                </div>
                <button 
                  type="button"
                  onClick={() => setEditingPkg(null)}
                  className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6">
                
                {/* General Info Section */}
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4">Informasi Umum</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-1">Nama Profil</label>
                      <input 
                        name="name"
                        type="text" 
                        defaultValue={editingPkg.name} 
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" 
                        required
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-1">Keterangan</label>
                      <textarea 
                        name="description"
                        defaultValue={editingPkg.description} 
                        rows={2}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" 
                      />
                    </div>
                    <div className="col-span-2 md:col-span-1">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Harga (IDR)</label>
                        <input 
                          name="price"
                          type="number" 
                          defaultValue={editingPkg.price} 
                          className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" 
                          required
                        />
                    </div>
                  </div>
                </div>

                {/* Bandwidth Specific Settings */}
                {view === 'bandwidth' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4">Limitasi Bandwidth</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Max Upload (TX)</label>
                        <div className="relative">
                          <input name="speedUp" type="number" defaultValue={editingPkg.speedUp} className="w-full border border-slate-300 rounded-lg px-3 py-2 pr-12 focus:ring-2 focus:ring-blue-500 outline-none" />
                          <span className="absolute right-3 top-2 text-slate-500 text-sm font-medium">Mbps</span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Max Download (RX)</label>
                        <div className="relative">
                          <input name="speedDown" type="number" defaultValue={editingPkg.speedDown} className="w-full border border-slate-300 rounded-lg px-3 py-2 pr-12 focus:ring-2 focus:ring-blue-500 outline-none" />
                          <span className="absolute right-3 top-2 text-slate-500 text-sm font-medium">Mbps</span>
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Burst Rate</label>
                        <input type="text" placeholder="e.g. 5M/5M" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Burst Threshold</label>
                        <input type="text" placeholder="e.g. 2M/2M" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Priority</label>
                        <select className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none">
                          {[1,2,3,4,5,6,7,8].map(p => (
                            <option key={p} value={p} selected={p===8}>{p} {p===8 ? '(Default)' : ''}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Hotspot Specific Settings */}
                {view === 'hotspot' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4">Konfigurasi Hotspot</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Address Pool</label>
                        <select className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none">
                          <option>hs-pool-1 (192.168.20.0/24)</option>
                          <option>hs-pool-2 (192.168.30.0/24)</option>
                          <option>none</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Shared Users</label>
                        <input type="number" defaultValue={1} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Max Upload (Mbps)</label>
                        <input name="speedUp" type="number" defaultValue={editingPkg.speedUp} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Max Download (Mbps)</label>
                        <input name="speedDown" type="number" defaultValue={editingPkg.speedDown} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>

                      <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Session Timeout</label>
                          <div className="flex gap-2">
                            <input type="number" defaultValue={30} className="w-2/3 border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                            <select className="w-1/3 border border-slate-300 rounded-lg px-2 py-2 bg-slate-50 text-sm">
                              <option>Days</option>
                              <option>Hours</option>
                            </select>
                          </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* PPP Specific Settings */}
                {view === 'ppp' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4">Konfigurasi PPPoE</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Local Address</label>
                        <input type="text" placeholder="10.10.10.1" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Remote Address</label>
                        <select className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm">
                          <option>pool_ppp_01</option>
                          <option>pool_ppp_02</option>
                        </select>
                      </div>

                      <div className="col-span-2">
                        <label className="block text-sm font-medium text-slate-700 mb-1">DNS Server</label>
                        <input type="text" placeholder="8.8.8.8, 8.8.4.4" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm" />
                        <p className="text-xs text-slate-400 mt-1">Separate multiple DNS servers with comma.</p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Max Upload (Mbps)</label>
                        <input name="speedUp" type="number" defaultValue={editingPkg.speedUp} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Max Download (Mbps)</label>
                        <input name="speedDown" type="number" defaultValue={editingPkg.speedDown} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>

                      <div className="flex items-center mt-6">
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" defaultChecked />
                            <span className="text-sm text-slate-700 font-medium">Only One (Limit 1 session)</span>
                          </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* Warning/Info Box */}
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-sm text-amber-800">
                      <p className="font-bold">Perhatian</p>
                      <p>Perubahan pada profil ini akan berlaku untuk pelanggan baru. Pelanggan eksisting mungkin perlu diproses ulang atau reconnect untuk menerapkan perubahan limitasi.</p>
                  </div>
                </div>

              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-slate-100 bg-slate-50 rounded-b-xl flex justify-end gap-3 sticky bottom-0 z-10">
                <button 
                  type="button"
                  onClick={() => setEditingPkg(null)}
                  className="px-5 py-2.5 text-slate-600 font-medium hover:bg-slate-200 rounded-lg transition-colors"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 shadow-sm transition-all flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {packageToDelete && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-rose-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Hapus Profil Paket?</h3>
              <p className="text-slate-500 mb-6 text-sm">
                Anda akan menghapus profil <strong>{packageToDelete.name}</strong>.
                Tindakan ini tidak dapat dibatalkan dan mungkin mempengaruhi pelanggan yang menggunakan paket ini.
              </p>
              <div className="flex gap-3 justify-center">
                <button 
                  onClick={() => setPackageToDelete(null)}
                  className="px-5 py-2.5 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Batal
                </button>
                <button 
                  onClick={handleDelete}
                  className="px-5 py-2.5 bg-rose-600 text-white font-medium rounded-lg hover:bg-rose-700 shadow-sm transition-colors"
                >
                  Ya, Hapus
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
