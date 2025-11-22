import React, { useState } from 'react';
import { Save, CreditCard, Shield } from 'lucide-react';

export const PaymentGateway: React.FC = () => {
  const [mode, setMode] = useState('sandbox');

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Payment Gateway</h1>
      
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-indigo-50 text-indigo-800 font-bold flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Integrasi Pembayaran Digital
        </div>
        
        <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Provider</label>
                    <select className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none">
                        <option value="midtrans">Midtrans</option>
                        <option value="xendit">Xendit</option>
                        <option value="tripay">Tripay</option>
                        <option value="oy">Oy! Indonesia</option>
                    </select>
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Mode Environment</label>
                     <div className="flex items-center gap-4 mt-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="mode" checked={mode === 'sandbox'} onChange={() => setMode('sandbox')} />
                            <span className="text-sm">Sandbox (Test)</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="mode" checked={mode === 'production'} onChange={() => setMode('production')} />
                            <span className="text-sm">Production (Live)</span>
                        </label>
                     </div>
                </div>

                <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Merchant ID</label>
                    <input type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 font-mono" placeholder="M-12345678" />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Server Key</label>
                    <input type="password" value="SB-Mid-server-xxxx" className="w-full border border-slate-300 rounded-lg px-3 py-2 font-mono" />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Client Key</label>
                    <input type="text" value="SB-Mid-client-xxxx" className="w-full border border-slate-300 rounded-lg px-3 py-2 font-mono" />
                </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <h4 className="font-bold text-sm text-slate-700 mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4" /> Pengaturan Biaya
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Biaya Admin (Flat IDR)</label>
                        <input type="number" placeholder="0" className="w-full border border-slate-300 rounded px-3 py-2" />
                    </div>
                    <div>
                         <label className="block text-xs font-medium text-slate-500 mb-1">Biaya Admin (%)</label>
                         <input type="number" placeholder="0" className="w-full border border-slate-300 rounded px-3 py-2" />
                    </div>
                    <div className="col-span-2 flex items-center gap-2">
                         <input type="checkbox" id="charge_customer" className="rounded text-indigo-600" />
                         <label htmlFor="charge_customer" className="text-sm text-slate-700">Bebankan biaya admin ke pelanggan (Total + Fee)</label>
                    </div>
                </div>
            </div>

            <div className="pt-2">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 shadow-sm">
                    <Save className="w-4 h-4" /> Simpan Konfigurasi
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};
