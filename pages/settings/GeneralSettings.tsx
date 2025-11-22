import React, { useState } from 'react';
import { Save, ArrowLeft, Building, AlertCircle, Globe, Settings, FileText } from 'lucide-react';

export const GeneralSettings: React.FC = () => {
  const [bankCount, setBankCount] = useState(1);

  const [formData, setFormData] = useState({
    company: 'Harmonika ID',
    address: 'Jl Mangga No.02 Rt 02/05 Pasir Putih Sawangan Depok 16519',
    phone: '62811130291',
    timezone: 'Asia/Jakarta',
    systemMode: 'Hybrid', // PPPoE, Hotspot, Static DHCP, Hybrid
    invoiceDesc: 'High Speed Internet Package Service',
    invoicePrefix: 'INV',
    invoiceAutoIncrement: true,
    paymentDate: 'D-5',
    renewalLimit: 'D-5',
    // Bank 1
    bankName1: '',
    accName1: '',
    accNumber1: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Pengaturan berhasil disimpan!');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Pengaturan Umum</h1>
           <p className="text-slate-500">Konfigurasi dasar aplikasi dan perusahaan.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50">
          <h2 className="font-bold text-slate-800 flex items-center gap-2">
            <Building className="w-4 h-4 text-blue-600" />
            Informasi Perusahaan & Sistem
          </h2>
        </div>
        
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Perusahaan */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
              <label className="md:col-span-1 block text-sm font-medium text-slate-700 flex items-center gap-2">
                <AlertCircle className="w-3 h-3 text-emerald-500" />
                Nama ISP / Perusahaan
              </label>
              <div className="md:col-span-2">
                <input 
                  type="text" 
                  name="company" 
                  value={formData.company} 
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" 
                  required 
                />
              </div>
            </div>

            {/* Alamat */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
              <label className="md:col-span-1 block text-sm font-medium text-slate-700">
                Alamat Lengkap
              </label>
              <div className="md:col-span-2">
                <textarea 
                  name="address" 
                  rows={3}
                  value={formData.address} 
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" 
                  required 
                />
              </div>
            </div>

            {/* Nomor HP */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
              <label className="md:col-span-1 block text-sm font-medium text-slate-700">
                Kontak Support
              </label>
              <div className="md:col-span-2">
                <input 
                  type="text" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" 
                  required 
                />
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* System Config */}
             <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
              <label className="md:col-span-1 block text-sm font-medium text-slate-700 flex items-center gap-2">
                <Settings className="w-3 h-3 text-slate-400" />
                Mode Sistem
              </label>
              <div className="md:col-span-2">
                <select 
                  name="systemMode"
                  value={formData.systemMode}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="PPPoE">PPPoE Only</option>
                  <option value="Hotspot">Hotspot Only</option>
                  <option value="Static">Static IP / DHCP</option>
                  <option value="Hybrid">Hybrid (All Modes)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
              <label className="md:col-span-1 block text-sm font-medium text-slate-700 flex items-center gap-2">
                <Globe className="w-3 h-3 text-slate-400" />
                Timezone
              </label>
              <div className="md:col-span-2">
                <select 
                  name="timezone"
                  value={formData.timezone}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="Asia/Jakarta">Asia/Jakarta (WIB)</option>
                  <option value="Asia/Makassar">Asia/Makassar (WITA)</option>
                  <option value="Asia/Jayapura">Asia/Jayapura (WIT)</option>
                </select>
              </div>
            </div>

            <hr className="border-slate-100" />
            
            {/* Invoice Settings */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
              <label className="md:col-span-1 block text-sm font-medium text-slate-700 flex items-center gap-2">
                <FileText className="w-3 h-3 text-slate-400" />
                Format Invoice
              </label>
              <div className="md:col-span-2 flex gap-4">
                 <div className="flex-1">
                    <label className="text-xs text-slate-500 mb-1 block">Prefix</label>
                    <input 
                      type="text" 
                      name="invoicePrefix" 
                      value={formData.invoicePrefix} 
                      onChange={handleChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" 
                    />
                 </div>
                 <div className="flex-1">
                    <label className="text-xs text-slate-500 mb-1 block">Deskripsi Default</label>
                    <input 
                      type="text" 
                      name="invoiceDesc" 
                      value={formData.invoiceDesc} 
                      onChange={handleChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" 
                    />
                 </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Bank Accounts */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
              <label className="md:col-span-1 block text-sm font-medium text-slate-700">
                Rekening Bank
              </label>
              <div className="md:col-span-2">
                <select 
                  value={bankCount} 
                  onChange={(e) => setBankCount(parseInt(e.target.value))}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value={1}>1 Rekening Bank</option>
                  <option value={2}>2 Rekening Bank</option>
                  <option value={3}>3 Rekening Bank</option>
                </select>
              </div>
            </div>

            {/* Bank 1 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-100">
               <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Bank 1</label>
                  <input type="text" name="bankName1" value={formData.bankName1} onChange={handleChange} placeholder="Nama Bank" className="w-full border border-slate-300 rounded px-3 py-2" required />
               </div>
               <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Atas Nama</label>
                  <input type="text" name="accName1" value={formData.accName1} onChange={handleChange} placeholder="Atas Nama" className="w-full border border-slate-300 rounded px-3 py-2" required />
               </div>
               <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">No. Rekening</label>
                  <input type="text" name="accNumber1" value={formData.accNumber1} onChange={handleChange} placeholder="No. Rekening" className="w-full border border-slate-300 rounded px-3 py-2" required />
               </div>
            </div>

             {/* Automation Rules */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start mt-4">
              <label className="md:col-span-1 block text-sm font-medium text-slate-700">
                Otomatisasi
              </label>
              <div className="md:col-span-2 flex gap-4">
                 <div className="flex-1">
                    <label className="text-xs text-slate-500 mb-1 block">Generate Invoice</label>
                    <select 
                      name="paymentDate"
                      value={formData.paymentDate}
                      onChange={handleChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                      <option value="D-5">H-5 Jatuh Tempo</option>
                      <option value="D-7">H-7 Jatuh Tempo</option>
                      <option value="D-10">H-10 Jatuh Tempo</option>
                    </select>
                 </div>
                 <div className="flex-1">
                    <label className="text-xs text-slate-500 mb-1 block">Isolir Otomatis</label>
                    <select 
                      name="renewalLimit"
                      value={formData.renewalLimit}
                      onChange={handleChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                      <option value="D-0">Saat Jatuh Tempo</option>
                      <option value="D+1">H+1 Jatuh Tempo</option>
                      <option value="D+3">H+3 Jatuh Tempo</option>
                      <option value="OFF">Non-aktif</option>
                    </select>
                 </div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <button 
                type="submit" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors shadow-sm"
              >
                <Save className="w-4 h-4" />
                Simpan Perubahan
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};
