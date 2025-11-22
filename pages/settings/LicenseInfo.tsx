import React from 'react';
import { ShieldCheck, Check, Info } from 'lucide-react';

export const LicenseInfo: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Informasi Lisensi</h1>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-8 h-8" />
                    <h2 className="text-2xl font-bold">ISP Nexus Enterprise</h2>
                </div>
                <p className="text-blue-100">Licensed to: Harmonika ID</p>
                <p className="text-blue-100 text-sm">Serial Key: XXXX-YYYY-ZZZZ-AAAA</p>
            </div>
            <div className="mt-4 md:mt-0 text-center md:text-right">
                <div className="px-4 py-1 bg-white/20 rounded-full text-sm font-medium mb-2 inline-block">Active License</div>
                <p className="font-bold text-xl">Expires: Unlimited</p>
            </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <h3 className="font-bold text-slate-800 mb-4">Fitur Paket Enterprise</h3>
                <ul className="space-y-3">
                    {[
                        'Unlimited Customer Management',
                        'Multi-Router Mikrotik Sync',
                        'Advanced Billing & Automation',
                        'WhatsApp & Email Gateway Integration',
                        'Payment Gateway Support',
                        'Android Mobile App (White Label)',
                        'Priority Support 24/7'
                    ].map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-600 text-sm">
                            <div className="bg-emerald-100 p-1 rounded-full">
                                <Check className="w-3 h-3 text-emerald-600" />
                            </div>
                            {feature}
                        </li>
                    ))}
                </ul>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                 <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Info className="w-4 h-4" /> System Information
                 </h3>
                 <div className="space-y-4 text-sm">
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                        <span className="text-slate-500">App Version</span>
                        <span className="font-bold text-slate-700">v2.5.0 (Stable)</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                        <span className="text-slate-500">Framework</span>
                        <span className="font-bold text-slate-700">React 18 + Tailwind</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                        <span className="text-slate-500">Database</span>
                        <span className="font-bold text-slate-700">PostgreSQL 14</span>
                    </div>
                    <div className="flex justify-between pb-2">
                        <span className="text-slate-500">Last Update</span>
                        <span className="font-bold text-slate-700">2023-10-25</span>
                    </div>
                    <button className="w-full bg-slate-900 text-white py-2 rounded-lg text-sm mt-4 hover:bg-slate-800 transition-colors">
                        Check for Updates
                    </button>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};
