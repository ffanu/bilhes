import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Ticket, Copy, Printer, RefreshCcw } from 'lucide-react';

export const Vouchers: React.FC = () => {
  const { vouchers, packages, generateVouchers } = useData();
  const [qty, setQty] = useState(10);
  const [selectedPkg, setSelectedPkg] = useState(packages[0]?.id || '');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Hotspot Vouchers</h1>
          <p className="text-slate-500">Generate and manage WiFi access codes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-fit">
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
            <Ticket className="w-5 h-5 text-blue-600" />
            Generate Vouchers
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Package Profile</label>
              <select 
                className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                value={selectedPkg}
                onChange={(e) => setSelectedPkg(e.target.value)}
              >
                {packages.map(p => (
                  <option key={p.id} value={p.id}>{p.name} - Rp {p.price}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Quantity</label>
              <input 
                type="number" 
                min="1" 
                max="100"
                className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                value={qty}
                onChange={(e) => setQty(parseInt(e.target.value))}
              />
            </div>
            <button 
              onClick={() => generateVouchers(qty, selectedPkg)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors flex justify-center items-center gap-2"
            >
              <RefreshCcw className="w-4 h-4" />
              Generate Batch
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-slate-900">Available Vouchers</h3>
            <button className="text-slate-500 hover:text-blue-600 flex items-center gap-1 text-sm">
              <Printer className="w-4 h-4" />
              Print List
            </button>
          </div>
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Code</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Package</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {vouchers.slice(0, 10).map((voucher) => { // Show latest 10
                  const pkg = packages.find(p => p.id === voucher.packageId);
                  return (
                    <tr key={voucher.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-mono font-bold text-blue-600 flex items-center gap-2">
                        {voucher.code}
                        <Copy className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" />
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{pkg?.name}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${voucher.isUsed ? 'bg-slate-100 text-slate-500' : 'bg-emerald-100 text-emerald-700'}`}>
                          {voucher.isUsed ? 'USED' : 'AVAILABLE'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {new Date(voucher.generatedAt).toLocaleDateString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};