import React, { useState } from 'react';
import { Save, MessageCircle, Server } from 'lucide-react';

export const WhatsappSettings: React.FC = () => {
  const [provider, setProvider] = useState('wablas');

  const templates = [
    { id: 'bill', label: 'Tagihan Jatuh Tempo', default: 'Halo {name}, tagihan internet Anda sebesar {amount} jatuh tempo pada {date}. Mohon segera lakukan pembayaran.' },
    { id: 'paid', label: 'Pembayaran Diterima', default: 'Terima kasih {name}, pembayaran invoice {invoice} sebesar {amount} telah kami terima.' },
    { id: 'isolate', label: 'Notifikasi Isolir', default: 'Maaf {name}, layanan internet Anda telah diisolir sementara karena belum ada pembayaran. Mohon lunasi tagihan Anda.' },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">WhatsApp Gateway</h1>
      
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-emerald-50 text-emerald-800 font-bold flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            Konfigurasi Koneksi
        </div>
        <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Provider Gateway</label>
                    <select 
                        value={provider}
                        onChange={(e) => setProvider(e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                        <option value="wablas">Wablas</option>
                        <option value="fonnte">Fonnte</option>
                        <option value="ultramsg">UltraMsg</option>
                        <option value="wa360">WA360</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">API Domain / URL</label>
                    <input type="text" placeholder="https://..." className="w-full border border-slate-300 rounded-lg px-3 py-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Sender Phone Number</label>
                    <input type="text" placeholder="628..." className="w-full border border-slate-300 rounded-lg px-3 py-2" />
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">API Key / Token</label>
                <input type="password" value="****************" className="w-full border border-slate-300 rounded-lg px-3 py-2" />
            </div>
            <div className="flex items-center gap-2 pt-2">
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium">Test Connection</button>
            </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-slate-700">
            Template Pesan Otomatis
        </div>
        <div className="p-6 space-y-6">
            {templates.map(t => (
                <div key={t.id}>
                    <label className="block text-sm font-bold text-slate-700 mb-2">{t.label}</label>
                    <textarea 
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 h-24 text-sm font-mono"
                        defaultValue={t.default}
                    />
                    <p className="text-xs text-slate-400 mt-1">Variable: {'{name}, {amount}, {date}, {invoice}'}</p>
                </div>
            ))}
            <div className="pt-4 border-t border-slate-100">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2">
                    <Save className="w-4 h-4" /> Simpan Pengaturan
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};
